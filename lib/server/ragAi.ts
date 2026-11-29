import "server-only";
import type { EmotionId } from "@/types/api";
import { AiError, chatJson } from "./openai";
import { RANKED, TENDER } from "./ragConstants";

// 추천 RAG가 AI를 부르는 곳은 두 군데뿐이다.
//  1) splitText : 사용자 문장을 "감정 문장"과 "경험 문장"으로 나눈다 (검색 전)
//  2) pickRanked: 검색으로 추린 후보의 프로필 글을 읽고 순위와 이유를 정한다 (검색 후)
// 후보를 떠올리는 일은 AI에게 시키지 않는다. 후보는 영화 표 검색이 정하고, AI는 그 안에서 고르기만 한다.

export type Split = {
  feel: string; // 사용자가 지금 느끼는 감정 한 문장 → 영화의 "등장인물 감정"과 비교한다
  situation: string | null; // 겪은 상황 한 문장(없으면 null) → 영화의 "다루는 상황"과 비교한다
  care: number[]; // 조심할 상황 번호(1~7, care.ts CARES 순서). 낱말 규칙이 놓친 돌려 말한 경우를 잡으려고 AI에게도 고르게 한다
  failed: boolean; // 나누지 못해 원문을 그대로 쓴 경우
};

// 왜 나누나: 영화 프로필이 "상황"과 "인물의 감정"으로 나뉘어 있어서, 사용자 문장도 같은 모양으로 맞춰야 비교가 잘 된다.
// 왜 이름·숫자를 빼게 하나: 영화 글에는 그런 말이 없어 검색에 도움이 안 되고, 이 문장이 추적 기록에 남기 때문이다(원문은 남기지 않는다).
const SPLIT_SYSTEM = `사용자의 문장을 영화 검색에 쓸 문장으로 나눈다. 반드시 JSON 하나로만 답한다.
feel: 사용자가 지금 느끼는 감정을 한 문장으로 쓴다. 비꼬거나 반대로 말했으면 실제 감정으로 쓴다. 문장에 감정이 드러나지 않으면 함께 주어진 감정을 바탕으로 쓴다.
situation: 사용자가 겪은 상황·경험을 한 문장으로 쓴다. 문장에 상황이 없으면 null. 지어내지 않는다.
이름·학교·회사·지역·날짜·숫자 같은 누구인지 알 수 있는 말은 빼고 일반적인 말로 바꿔 쓴다.
care: 아래 조심할 상황 중 사용자가 겪은 것의 번호 배열. 직접 그 낱말을 쓰지 않고 돌려 말해도 해당하면 고른다(예: 무리에서 자기만 빼고 어울린다 → 5). 없으면 [].
1 반려동물의 죽음 2 가까운 사람의 죽음 3 본인이나 가족의 큰 병 4 스스로를 해치고 싶은 생각 5 따돌림·괴롭힘 6 폭력·학대 피해 7 아이를 잃음
형식: {"feel": "", "situation": null, "care": []}`;

/**
 * 사용자 문장을 감정 문장과 경험 문장으로 나눈다.
 * 나누지 못하면(시간 초과·형식 오류) 추천을 멈추지 않고 원문을 양쪽에 쓴다. 검색은 조금 덜 정확해지지만 추천은 나간다.
 * 충전금 소진(BudgetError)만은 덮지 않고 그대로 던진다: 뒤의 호출도 어차피 실패하므로 화면이 "오늘은 쉬어요"를 보여 줘야 한다.
 */
export async function splitText(text: string, emotion: EmotionId, timeoutMs: number): Promise<Split> {
  const fallback: Split = { feel: text, situation: text, care: [], failed: true };
  let raw: { feel?: unknown; situation?: unknown; care?: unknown };
  try {
    // 짧은 정리 작업이라 추론(생각하는 단계)을 끈다. 켜면 1초 넘게 더 걸린다
    raw = await chatJson(SPLIT_SYSTEM, `사용자 문장: ${text}\n감정: ${emotion}`, 300, timeoutMs, "none");
  } catch (e) {
    if (e instanceof AiError) return fallback;
    throw e;
  }
  if (typeof raw.feel !== "string" || !raw.feel.trim()) return fallback;
  const situation = typeof raw.situation === "string" && raw.situation.trim() ? raw.situation.trim() : null;
  const care = [...new Set((Array.isArray(raw.care) ? raw.care : []).filter((n): n is number => Number.isInteger(n) && n >= 1 && n <= 7))];
  return { feel: raw.feel.trim(), situation, care, failed: false };
}

export type PickInput = {
  feel: string;
  situation: string | null;
  emotion: EmotionId;
  directionAsk: string; // 고른 방향을 풀어 쓴 말 (pickMovie.ts의 DIRECTION_ASK)
  // TMDB에서 온 글(줄거리 등)은 넣지 않는다. 우리 프로필 글 3종과 제목·연도만 준다
  movies: { title: string; year: number | null; situation: string; character_feel: string; after_feel: string }[];
};

/** AI가 정한 순위의 한 줄. index는 PickInput.movies의 자리(0부터). skip_replaced: 탈락 이유를 기본 문구로 바꿨으면 AI의 원래 문장(추적 기록용), 아니면 null */
export type Ranked = { index: number; pick_reason: string; skip_reason: string; skip_replaced: string | null };

// 탈락 이유가 검사에 걸리면 AI에게 다시 묻지 않고(시간이 없다) 이 문구로 바꾼다(11/29 동훈 결정).
// 걸리는 수가 많으면 처리 방법을 다시 정하기로 했다 → 추적 기록의 skip_replaced로 센다.
export const SKIP_REASON_FALLBACK = "이번엔 다른 영화가 조금 더 맞았어요";
// 프로필 글에 없는 사실. AI가 지어내기 쉬운 것들이다(11/29 실제 요청에서 "상영 시간이 길게 느껴질 수 있어요")
// 공백을 지운 문장에서 찾으므로 다른 뜻으로도 쓰이는 낱말은 좁혀 둔다("배우는 이야기", "수상한 분위기"가 걸렸다, 11/29 리뷰)
const SKIP_BANNED = ["상영시간", "러닝타임", "평점", "수상작", "수상경력", "상을받", "배우의", "배우가", "배우들", "주연", "감독", "관람등급"];
const squash = (s: string) => s.replace(/\s+/g, "");
const SKIP_MAX = 45; // 지시문은 40자로 시키고, 1~5자 넘친 문장(실측 41자)까지는 버리지 않는다(화면은 줄바꿈으로 보여 준다)

/**
 * 탈락 이유가 "영화 쪽 특징 + 지금 사용자에게 안 맞는 점" 모양인지 코드로 확인한다. 통과하면 다듬은 문장, 아니면 null.
 * AI가 사용자 쪽 부분(skip_user)을 따로 적게 해서, 그 부분이 문장 안에 실제로 있고 앞에 영화 쪽 부분도 있는지 본다.
 * 11/29: 이 모양을 프롬프트로만 시켰더니 영화 감정을 나열하거나("슬프고 묵직한 여운이 남아요") 줄거리를 요약했다.
 */
function checkSkip(reason: unknown, userPart: unknown, title: string): { ok: string } | { fail: string } {
  if (typeof reason !== "string" || typeof userPart !== "string") return { fail: "no_field" };
  const r = reason.trim();
  const len = [...r].length;
  if (len < 8 || len > SKIP_MAX) return { fail: `length_${len}` };
  const sr = squash(r);
  const su = squash(userPart);
  if (su.length < 4 || !sr.includes(su)) return { fail: "user_part_missing" };
  if (sr.length - su.length < 4) return { fail: "movie_part_missing" };
  const tk = titleKey(title);
  if (tk.length >= 2 && titleKey(r).includes(tk)) return { fail: "title" };
  if (SKIP_BANNED.some((w) => sr.includes(w))) return { fail: "banned" };
  // "잘 맞아요"로 끝나면 탈락 이유가 아니라 추천 이유다(11/29: '실컷 울기'처럼 후보가 다 잘 맞을 때 이렇게 썼다)
  if (/잘맞아요|어울려요/.test(sr) && !/않|안맞|안어울|덜/.test(sr)) return { fail: "says_fits" };
  return { ok: r };
}

/**
 * 탈락 이유 다섯 문장에 "지금은"·"오늘은"이 되풀이되면 두 번째부터 그 낱말만 지운다(11/29: 다섯 문장이 모두 "지금은 …"으로 시작해 어색했다).
 * 이 두 낱말은 빼도 문장이 깨지지 않는다("우정 갈등이 있어 지금은 웃음만 즐기기엔 답답해요" → "… 있어 웃음만 즐기기엔 답답해요").
 * 지시문으로도 막지만 작은 모델이라 다 지키지 못해 코드로 한 번 더 막는다. 기본 문구로 바꾼 문장은 건드리지 않는다.
 */
function trimRepeatedTime(ranked: Ranked[]): Ranked[] {
  let used = false;
  return ranked.map((r) => {
    if (r.skip_replaced !== null || !/(^|\s)(지금은|오늘은)\s/.test(r.skip_reason)) return r;
    if (!used) { used = true; return r; }
    return { ...r, skip_reason: r.skip_reason.replace(/(^|\s)(지금은|오늘은)\s+/g, "$1").trim() };
  });
}

// 후보는 코드가 이미 걸러 둔 것이라 지시문에는 "이런 영화는 빼라"는 말을 넣지 않는다. 지시가 길면 실수가 는다.
// 예외: 마음이 약한 감정이면 사용자 메시지에 폭행·학대 한 줄을 더한다(pickRanked의 careLine).
// "글에 있는 내용만"을 넣은 이유: AI는 제목·연도와 프로필 글만 받는데, "상영 시간이 길게 느껴질 수 있어요"처럼 모르는 사실을 지어내거나
// "유쾌한 소동을 즐기고 싶어요"처럼 영화가 아니라 사용자 마음을 탈락 이유로 쓴 경우가 있었다(11/29 실제 요청).
// 그걸 막으려고 "그 영화가 어떤 영화인지를 쓴다"를 넣었더니 줄거리 요약이, "영화 쪽 특징으로"로 바꾸니 영화 감정 나열이 됐다(11/29 동훈 확인).
// 그래서 화면과 처음 약속한 문구 모양("영화의 점 + 지금 사용자에게 왜 안 맞는지")을 예시로 주고, checkSkip이 코드로 확인한다.
// 추천 이유와 탈락 이유를 둘 다 받는 까닭: 뒤에서 OTT를 다시 확인한 뒤 위쪽 3편 중 하나를 고르고 나머지를 "고민했던 후보"로 보여 주므로,
// 어느 영화가 추천작이 될지 이 시점에는 모른다(pickMovie.ts).
// 건네는 말 규칙(11/29 동훈). 처음엔 "제외했어요"처럼 고르는 과정을 설명해 공감·응원으로 바꿨다.
// 두 안을 24건씩 비교: "공감 + 응원으로 맺기"는 '당신' 2건·과정 설명 1건·"…요, 오늘은…"처럼 쉼표로 늘어지는 문장이 잦았고,
// "공감 + 응원·한마디 또는 권하는 짧은 이유"(지금 것)는 '당신' 0건·과정 설명 0건으로 더 자연스러웠다. 줄표(—)는 둘 다 0건이었다.
// 처음 문구 "이 영화들을 권하는"을 따라 "웃을 수 있는 영화들과 쉬어요"처럼 여러 편을 가리켰는데, 화면에는 1편만 보인다(11/29 QA 14건 중 약 9건).
// 그래서 영화를 한 편으로 말하게 한다. 임시 로직의 건네는 말(pickMovie.ts)도 같은 줄(ONE_MOVIE_RULE)을 쓴다.
export const ONE_MOVIE_RULE = `사용자에게는 영화 한 편만 보여 주므로, 영화는 한 편으로 말한다(예: "이 영화", "편하게 웃을 수 있는 영화").`;
const MESSAGE_RULE = `먼저 사용자의 마음에 공감하고, 이어서 응원이나 사람처럼 건네는 가벼운 한마디, 또는 이 영화를 권하는 짧은 이유를 적는다.
${ONE_MOVIE_RULE}
무엇을 빼거나 골랐는지, 어떤 기준·순서로 골랐는지 같은 고르는 과정은 말하지 않는다. 줄표(—)는 쓰지 않는다.`;
const PICK_SYSTEM = `너는 지금 기분에 맞는 영화를 골라 주는 큐레이터다. 반드시 JSON 하나로만 답한다.
아래 후보 목록의 영화만 고를 수 있다. 번호로 답한다. 목록에 없는 영화는 고르지 않는다.
사용자의 감정과 원하는 것에 어울리는 순서대로 정확히 ${RANKED}편을 고른다.
각 영화: n(후보 번호), title(그 번호의 영화 제목을 목록 그대로), pick_reason(이 영화를 추천하는 이유, 사용자 기분 기준 해요체 한 문장),
skip_reason(이번엔 고르지 않을 때 이유. 앞부분은 그 영화의 어떤 점, 뒷부분은 그 점이 사용자의 감정·원하는 것과 어긋나는 까닭을 한 문장으로 잇는다. 해요체, 영화 제목은 넣지 않는다. 화면에 "〈제목〉 이유"로 붙어 보인다),
skip_user(skip_reason의 뒷부분, 즉 어긋나는 까닭 부분을 글자 그대로).
skip_reason 길이: 띄어쓰기 포함 30자 안팎, 절대 40자를 넘기지 않는다. 영화 쪽은 낱말 두세 개로 줄이고 줄거리를 설명하지 않는다.
친구에게 말하듯 자연스러운 한국어로 쓴다. 다섯 문장은 시작과 끝맺음을 서로 다르게 쓴다. "지금은"·"오늘은"은 다섯 문장을 통틀어 한 번만 쓴다.
skip_reason 참고 예(모양을 그대로 따라 하지 말고 말투만 참고): "웃기긴 한데 웃을 힘까진 안 날 것 같아요"(skip_user: "웃을 힘까진 안 날 것 같아요"), "잔잔한 편이라 보다가 늘어질 수 있어요", "여운이 묵직해서 쉬려던 마음엔 버거워요", "긴장이 계속돼서 편히 웃긴 어려워요", "그리움이 길게 이어져 펑펑 울기엔 잔잔해요", "악당과의 싸움이 길어 머리 식히기엔 바빠요", "따뜻하지만 속 시원한 한 방은 약해요".
skip_reason 나쁜 예: 영화 설명만 하는 것("슬프고 묵직한 여운이 남아요"), 줄거리 요약, 맞는다는 말("울고 싶은 마음에 잘 맞아요"), 딱딱한 말("웃음만 원하면 덜 맞아요"), 사용자를 높이는 말("원하시는").
후보가 모두 잘 맞아 보여도 탈락 이유에는 그 영화가 다른 후보보다 아쉬운 점을 쓴다.
두 이유 모두 후보 목록에 주어진 글에 있는 내용만 쓴다. 글에 없는 사실(상영 시간, 수위, 배우, 평점, 수상 등)은 쓰지 않는다.
message: 사용자에게 건네는 말 한두 문장. 해요체. 영화 제목은 넣지 않는다.
${MESSAGE_RULE}
사용자가 겪은 일을 그대로 되풀이해 쓰지 않는다.
이유는 반드시 그 번호의 영화 글만 보고 쓴다. 다른 번호 영화의 내용과 섞지 않는다.
형식: {"message": "...", "ranked": [{"n": 1, "title": "", "pick_reason": "", "skip_reason": "", "skip_user": ""}]}`;

// 후보 12편의 글을 읽고 5편을 고르는 데 추론까지 하면 시간이 모자란다(임시 로직과 같은 설정을 쓴다)
const PICK_EFFORT = process.env.OPENAI_CANDIDATE_EFFORT ?? "none";

// 제목 비교용: 끝에 붙은 "(연도)"와 띄어쓰기·문장부호·대소문자를 무시한다.
// 후보 목록을 "제목 (연도)"로 보여 주기 때문에 AI가 연도까지 따라 적는다(11/29: 이걸 못 알아봐 추천이 전부 실패했다).
const titleKey = (t: string) => t.replace(/\s*\(\d{4}\)\s*$/, "").toLowerCase().replace(/[\s\p{P}\p{S}]+/gu, "");

/**
 * 후보의 프로필 글을 AI가 읽고 순위와 이유를 정한다.
 * AI가 목록에 없는 번호나 같은 번호를 답해도 결과가 깨지지 않게, 쓸 수 있는 줄만 남긴다. 하나도 없으면 AiError.
 * 실패는 AiError(메시지 "timeout"이면 시간 초과), 충전금 소진은 BudgetError.
 */
export async function pickRanked(input: PickInput, timeoutMs: number): Promise<{ message: string; ranked: Ranked[] }> {
  const list = input.movies
    .map((m, i) => `${i + 1}. ${m.title}${m.year ? ` (${m.year})` : ""}\n- 다루는 상황: ${m.situation}\n- 등장인물의 감정: ${m.character_feel}\n- 보고 난 뒤: ${m.after_feel}`)
    .join("\n");
  // 마음이 약한 감정일 때만 한 줄 더한다. 소재 표시(태그)는 〈빈집〉(남편의 폭행)과 〈신데렐라〉(계모의 구박)를 똑같이 "학대 중심"으로 적어 코드로는 구분이 안 된다.
  // 프로필 글에는 "남편에게 맞고 사는"처럼 드러나 있어 AI가 글을 읽고 거르게 한다(11/29 동훈 결정, C안). 코드 거르기의 보조 장치다.
  // "사용자에게 말하지 않는다"를 붙인 이유: 처음 문구("사용자는 마음이 약해져 있다")를 건네는 말에 그대로 따라 쓰거나 "학대 장면이 드러난 영화는 제외했어요"라고 설명했다(11/29).
  const careLine = TENDER.includes(input.emotion) ? "\n(고르는 기준, 사용자에게 말하지 않는다) 글에 폭행·학대 장면이 직접 드러나는 영화는 고르지 않는다." : "";
  const user = `사용자의 감정: ${input.feel} (${input.emotion})\n${input.situation ? `사용자의 상황: ${input.situation}\n` : ""}원하는 것: ${input.directionAsk}${careLine}\n\n후보 목록\n${list}`;
  const raw = await chatJson<{ message?: unknown; ranked?: unknown }>(PICK_SYSTEM, user, 1100, timeoutMs, PICK_EFFORT);

  if (typeof raw.message !== "string" || !Array.isArray(raw.ranked)) throw new AiError("invalid");
  const seen = new Set<number>();
  const ranked: Ranked[] = [];
  for (const r of raw.ranked as { n?: unknown; title?: unknown; pick_reason?: unknown; skip_reason?: unknown; skip_user?: unknown }[]) {
    let n = typeof r?.n === "string" ? Number(r.n) : r?.n; // "3"처럼 글자로 답하기도 한다
    // 제목도 함께 적게 해서 번호와 맞는지 확인한다. AI가 번호를 헷갈려 다른 영화의 이유를 붙인 일이 있었다(11/29 실제 요청).
    // 이유 문장은 방금 적은 제목의 영화를 따라가므로, 둘이 다르면 제목 쪽을 믿는다. 목록에 없는 제목이면 그 줄을 버린다.
    if (typeof r?.title === "string" && r.title.trim()) {
      const want = titleKey(r.title);
      const at = input.movies.findIndex((m) => titleKey(m.title) === want);
      if (at < 0) continue;
      n = at + 1;
    }
    if (typeof n !== "number" || !Number.isInteger(n) || n < 1 || n > input.movies.length || seen.has(n)) continue;
    if (typeof r.pick_reason !== "string") continue;
    seen.add(n);
    // 탈락 이유가 모양을 어겨도 영화는 버리지 않는다(추천작이 될 수도 있다). 이유만 기본 문구로 바꾼다
    // skip_replaced에는 걸린 까닭을 앞에 붙여 둔다(예: "[length_52] 원래 문장"). 어떤 검사에 많이 걸리는지 보려고
    const skip = checkSkip(r.skip_reason, r.skip_user, input.movies[n - 1].title);
    ranked.push({
      index: n - 1,
      pick_reason: r.pick_reason,
      skip_reason: "ok" in skip ? skip.ok : SKIP_REASON_FALLBACK,
      skip_replaced: "ok" in skip ? null : `[${skip.fail}] ${typeof r.skip_reason === "string" ? r.skip_reason : ""}`,
    });
  }
  if (!ranked.length) throw new AiError("invalid");
  return { message: raw.message, ranked: trimRepeatedTime(ranked) };
}
