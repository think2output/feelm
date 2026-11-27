import "server-only";
import type { ApiError, DirectionId, EmotionId, OttId, RecommendRequest, RecommendSuccess, Reject } from "@/types/api";
import { ALWAYS_AVOID, DARK_THEMES, careFor, touchesAny } from "./care";
import { getAudienceNotes } from "./audienceNotes";
import { AiError, BudgetError, chatJson } from "./openai";
import { myOttFirst, rejectReason } from "./rejectReason";
import { detailUrls, findMovie, movieInfo, type MovieInfo } from "./tmdb";
import { pickOne, uniqueById } from "./variety";

// 추천 (임시 로직: 설계 문서 "추천 흐름" 2~4번).
// 순서: 피할 소재 계산 → AI가 후보 8편(getCandidates) → TMDB로 실제 영화 확인 → 거르기 → 1편.
// RAG(HANDOFF 2장)로 바꿀 때는 getCandidates만 DB 검색으로 갈아끼운다. 나머지는 그대로 쓴다.

const TOTAL_MS = 15000; // 서버 전체 15초 (설계 문서 "시간 예산")
const AI_TIMEOUT_MS = 10000; // 설계 문서는 6초지만 11/26 실측 7.5~8.4초라 10초로 정함(동훈 결정, 우현에게 알림). 전체 15초는 그대로
const RETRY_MIN_LEFT_MS = 7000; // 남은 시간이 이보다 적으면 AI를 다시 부르지 않는다
const DETAIL_RESERVE_MS = 1500; // 후보 확인을 이만큼 일찍 끊어, 고른 영화의 상세 주소(위키데이터)를 조회할 시간을 남긴다
const CANDIDATES = 8;
const REJECTS = 4; // 고르는 과정 연출에서 빠지는 후보 수 (화면 Picking의 자리 4칸)
// 결과 화면 "고민했던 후보"도 이 값(같은 후보)을 그대로 쓴다. 늘려도 화면은 4편까지만, 줄이면 연출·결과 칸이 같이 준다(민주 요청 3)
// 후보 8편과 이유를 쓰는 데 추론까지 하면 6초를 넘었다(11/26 실측: low로 2회 모두 시간 초과). 그래서 추론을 최소로.
const CANDIDATE_EFFORT = process.env.OPENAI_CANDIDATE_EFFORT ?? "none";

// 마음이 약해져 있는 감정. 이때는 자살·안락사처럼 어두운 소재를 뺀다 (데모 care.ts의 규칙)
const TENDER: EmotionId[] = ["sad", "tired", "anxious", "lonely", "listless"];

const DIRECTION_ASK: Record<DirectionId, string> = {
  cry: "실컷 울 수 있는 영화",
  comfort: "다독여 주고 마음을 가라앉혀 주는 따뜻한 영화",
  shift: "그 일에서 잠시 벗어나 기분을 바꿔 주는 영화",
  stay: "지금 기분에 공감하며 곁에 머무는 영화",
  rest: "아무 생각 없이 편하게 볼 수 있는 영화",
  energy: "다시 해 볼 힘을 주는 영화",
  laugh: "가볍게 웃을 수 있는 영화",
  thrill: "푹 빠져들게 하는 몰입감 있고 두근거리는 영화",
  vent: "속이 시원해지는 통쾌한 영화",
  think: "보고 나서 여운이 남는 영화",
};

// AI에게 알려 줄 OTT 이름 (화면 문구 파일과 따로 둔다: 서버 프롬프트용)
const OTT_NAME: Record<OttId, string> = {
  netflix: "넷플릭스", tving: "티빙", coupang: "쿠팡플레이", disney: "디즈니+", wavve: "웨이브", watcha: "왓챠",
};

type Candidate = { title: string; original_title: string; year: number; pick_reason: string; skip_reason: string };
type AiOut = { message?: unknown; candidates?: unknown };

function systemPrompt(avoidThemes: string[]) {
  return `너는 지금 기분에 맞는 영화를 골라 주는 큐레이터다. 반드시 JSON 하나로만 답한다.
한국의 넷플릭스·티빙·쿠팡플레이·디즈니+·웨이브·왓챠에서 볼 수 있을 법한, 실제로 있는 영화만 고른다. 지어내지 않는다.
후보는 정확히 ${CANDIDATES}편, 어울리는 순서대로. 서로 비슷한 영화만 몰리지 않게 한다.
누구나 아는 대표작만 고르지 말고, 덜 알려졌지만 지금 기분에 잘 맞는 영화도 섞는다.
${avoidThemes.length ? `다음 소재가 중심인 영화는 고르지 않는다: ${avoidThemes.join(", ")}\n` : ""}각 후보: title(한국어 제목), original_title(원제, 원어 그대로), year(개봉 연도 숫자),
pick_reason(이 영화를 추천하는 이유, 사용자 기분 기준 한 문장),
skip_reason(이번엔 고르지 않을 때 이유. 해요체 한 문장, 40자 이내, 영화 제목은 넣지 않는다. 화면에 "〈제목〉 이유"로 붙어 보인다).
message: 사용자에게 건네는 말 한두 문장. 해요체. 영화 제목은 넣지 않는다.
형식: {"message": "...", "candidates": [{"title": "", "original_title": "", "year": 2019, "pick_reason": "", "skip_reason": ""}]}`;
}

function parse(raw: AiOut): { message: string; candidates: Candidate[] } | null {
  if (typeof raw.message !== "string" || !Array.isArray(raw.candidates)) return null;
  const candidates = raw.candidates.filter(
    (c): c is Candidate =>
      typeof c?.title === "string" && typeof c?.original_title === "string" && Number.isInteger(c?.year) &&
      typeof c?.pick_reason === "string" && typeof c?.skip_reason === "string",
  );
  return candidates.length ? { message: raw.message, candidates } : null;
}

/** 남은 시간 안에 끝나지 않으면 fallback을 돌려준다. 늦은 작업은 결과를 버린다(전체 15초를 넘기지 않으려고) */
function within<T>(work: Promise<T>, ms: number, fallback: T): Promise<T> {
  return Promise.race([work, new Promise<T>((resolve) => setTimeout(() => resolve(fallback), Math.max(0, ms)))]);
}

/**
 * AI에게 후보를 받는다. 형식이 틀리면 남은 시간 안에서 1번만 다시 묻는다.
 * 실패하면 이유를 돌려준다: 시간 초과면 timeout, 형식 오류면 ai_invalid (화면·GA가 구분한다)
 */
async function getCandidates(req: RecommendRequest, avoidThemes: string[], deadline: number) {
  // 고른 OTT를 AI에게 알려 준다. 모르고 고르면 후보 8편이 모두 다른 OTT 영화라 넓혀지는 경우가 생겼다(QA 상-1).
  const ott = req.my_ott.length ? `\n사용자가 구독한 OTT: ${req.my_ott.map((o) => OTT_NAME[o]).join(", ")} (한국에서 이 OTT로 볼 수 있는 영화를 우선 고른다)` : "";
  // 이 브라우저에서 최근 추천한 영화는 AI에게 미리 알려 빼게 한다. 그래도 내면 아래 pickMovie에서 ID로 한 번 더 거른다.
  const seen = req.seen?.length ? `\n이미 추천한 영화(고르지 않는다): ${req.seen.map((s) => s.title).join(", ")}` : "";
  // 싫어요한 영화도 같은 방식: AI가 후보 자리를 낭비하지 않게 미리 알리고, 아래에서 ID로 한 번 더 거른다(설계 문서 "싫어요한 영화는 다시 안 뜨게 하기").
  const disliked = req.disliked?.length ? `\n사용자가 싫다고 한 영화(고르지 않는다): ${req.disliked.map((s) => s.title).join(", ")}` : "";
  const user = `사용자 문장: ${req.text}\n감정: ${req.emotion}\n원하는 것: ${DIRECTION_ASK[req.direction]}${ott}${seen}${disliked}`;
  let failure: ApiError = "ai_invalid";
  for (let attempt = 0; attempt < 2; attempt++) {
    const left = deadline - Date.now();
    if (attempt > 0 && left < RETRY_MIN_LEFT_MS) break;
    try {
      // 다시 묻는 호출도 남은 시간보다 오래 기다리지 않는다
      const raw = await chatJson<AiOut>(systemPrompt(avoidThemes), user, 1500, Math.min(AI_TIMEOUT_MS, left), CANDIDATE_EFFORT);
      const out = parse(raw);
      if (out) return { ok: true as const, ...out };
      failure = "ai_invalid";
    } catch (e) {
      if (!(e instanceof AiError)) throw e; // 충전금 소진은 바로 위로
      failure = e.message === "timeout" ? "timeout" : "ai_invalid";
    }
  }
  return { ok: false as const, error: failure };
}

type Checked = { c: Candidate; info: MovieInfo };

export type PickResult = { ok: true; body: RecommendSuccess } | { ok: false; error: ApiError };

export async function pickMovie(req: RecommendRequest, coldStart: boolean, startedAt: number): Promise<PickResult> {
  const deadline = startedAt + TOTAL_MS;
  const care = careFor(req.text);
  const avoid = [...ALWAYS_AVOID, ...(TENDER.includes(req.emotion) && req.direction !== "cry" ? DARK_THEMES : []), ...care.keywords];

  let ai: Awaited<ReturnType<typeof getCandidates>>;
  try {
    ai = await getCandidates(req, care.themes, deadline);
  } catch (e) {
    if (e instanceof BudgetError) return { ok: false, error: "budget_exhausted" };
    throw e;
  }
  if (!ai.ok) return { ok: false, error: ai.error };

  // 후보를 동시에(병렬로) 확인한다. 못 찾은 영화·포스터/줄거리 없는 영화·성인물·피할 소재 영화는 버린다.
  // 한 후보에 TMDB를 여러 번 차례로 부르므로(검색 최대 2번 + 상세) 남은 시간 안에 못 끝난 후보는 버린다.
  // 최근 추천받은 영화(seen)·싫어요한 영화(disliked)도 버린다. 추천작뿐 아니라 고민했던 후보에도 다시 보이지 않게.
  // 싫어요 때문에 뺀 영화 수는 GA excluded_count로 보낸다(같은 영화가 두 번 걸려도 1편으로 셈).
  const seenIds = new Set((req.seen ?? []).map((s) => s.id));
  const dislikedIds = new Set((req.disliked ?? []).map((s) => s.id));
  const excluded = new Set<number>();
  const checkBudget = deadline - Date.now() - DETAIL_RESERVE_MS;
  const checked = (
    await Promise.all(
      ai.candidates.slice(0, CANDIDATES).map((c) =>
        within(
          (async (): Promise<Checked | null> => {
            const id = await findMovie(c.title, c.original_title, c.year);
            const info = id ? await movieInfo(id) : null;
            if (info && dislikedIds.has(info.id)) excluded.add(info.id);
            return info && !seenIds.has(info.id) && !dislikedIds.has(info.id) && !touchesAny(info.keywords, avoid) ? { c, info } : null;
          })(),
          checkBudget,
          null,
        ),
      ),
    )
  ).filter((x): x is Checked => x !== null);
  // 지금 센다: 시간 초과로 버린 후보도 뒤늦게 끝나면 excluded에 더해지므로, 응답 직전에 읽으면 수가 부풀려진다
  const excludedCount = excluded.size;
  // 제목이 달라도 같은 TMDB 영화면 하나만 남긴다(연출·고민했던 후보에 같은 영화가 겹치지 않게)
  const unique = uniqueById(checked, (m) => m.info.id);
  if (Date.now() > deadline) return { ok: false, error: "timeout" };

  // "상관없어요"(빈 배열)면 OTT로 거르지 않는다. 내 OTT에 없으면 국내 OTT 어디든 있는 영화로 넓힌다(조건 풀기 2단계).
  const mine = (m: Checked) => req.my_ott.length === 0 || m.info.providers.some((p) => req.my_ott.includes(p.id));
  // AI 1등을 그대로 쓰지 않고 위쪽 몇 편 중 무작위로 고른다(같은 영화만 나오는 문제, variety.ts)
  const onAnyOtt = (m: Checked) => m.info.providers.length > 0;
  const chosen = pickOne(unique, (m) => onAnyOtt(m) && mine(m), onAnyOtt);
  if (!chosen) return { ok: false, error: "no_provider" };

  const { keywords, ...movie } = chosen.info; // keywords는 거르기에만 쓰고 응답에는 넣지 않는다
  void keywords;
  // 연출용 "빠지는 후보": TMDB 확인을 통과한 나머지 후보를 AI 순위대로. 뺀 이유는 AI가 쓴 skip_reason,
  // 단 고른 OTT에 없어서 빠진 후보는 그 이유로 바꾼다. 추천작도 고른 OTT에 없으면(넓힌 경우) 바꾸지 않는다(rejectReason).
  // 확인된 영화만 쓰므로 포스터가 항상 있다. 모자라면 있는 만큼만(0편이면 화면이 연출을 건너뜀).
  const chosenOnMyOtt = mine(chosen);
  // 고른 OTT에 있는 후보를 먼저 채우고, 모자라면 없는 후보로 채운다(myOttFirst)
  const rejects: Reject[] = myOttFirst(unique.filter((m) => m !== chosen), mine)
    .slice(0, REJECTS)
    .map((m) => ({
      id: m.info.id,
      title: m.info.title,
      poster_path: m.info.poster_path,
      reason: rejectReason(m.c.skip_reason, m.info.providers, req.my_ott, chosenOnMyOtt),
    }));

  // 위키데이터에 작품 ID가 있는 OTT는 앱 상세 화면 주소로 바꾼다. 없으면 검색·TMDB 링크 그대로.
  // 전체 15초 안에서 남은 만큼만 기다린다. 못 받으면 검색·TMDB 링크로 보낸다.
  // 관객 반응(미리 만들어 둔 유튜브 댓글 요약)도 같은 때 동시에 읽는다. 없거나 늦으면 칸 없이 보낸다(audienceNotes.ts).
  const [details, audienceNotes] = await Promise.all([
    within(detailUrls(movie.id), deadline - Date.now(), {}),
    within(getAudienceNotes(movie.id), deadline - Date.now(), undefined),
  ]);
  const providers = movie.providers.map((p) => ({
    ...p,
    ...(details[p.id] ? { url: details[p.id]!, link_type: "detail" as const } : {}),
    is_my_ott: req.my_ott.includes(p.id),
  }));
  return {
    ok: true,
    body: {
      ok: true,
      recommendation_id: crypto.randomUUID(),
      emotion: req.emotion,
      direction: req.direction,
      message: ai.message,
      movie: { ...movie, providers, reason: chosen.c.pick_reason, ...(audienceNotes ? { audience_notes: audienceNotes } : {}) },
      rejects,
      meta: {
        latency_ms: Date.now() - startedAt,
        cold_start: coldStart,
        on_my_ott: providers.some((p) => p.is_my_ott), // 가짜 응답과 같은 기준: 고른 OTT에 실제로 있을 때만 true
        excluded_count: excludedCount,
      },
    },
  };
}
