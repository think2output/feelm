import "server-only";
import type { EmotionId } from "@/types/api";
import { AiError, chatJson } from "./openai";
import { RANKED } from "./ragConstants";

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

/** AI가 정한 순위의 한 줄. index는 PickInput.movies의 자리(0부터) */
export type Ranked = { index: number; pick_reason: string; skip_reason: string };

// 후보는 코드가 이미 안전하게 걸러 둔 것이라 "이런 영화는 빼라"는 말을 넣지 않는다. 지시가 길면 실수가 는다.
// "글에 있는 내용만"을 넣은 이유: AI는 제목·연도와 프로필 글만 받는데, "상영 시간이 길게 느껴질 수 있어요"처럼 모르는 사실을 지어내거나
// "유쾌한 소동을 즐기고 싶어요"처럼 영화가 아니라 사용자 마음을 탈락 이유로 쓴 경우가 있었다(11/29 실제 요청).
// 추천 이유와 탈락 이유를 둘 다 받는 까닭: 뒤에서 OTT를 다시 확인한 뒤 위쪽 3편 중 하나를 고르고 나머지를 "고민했던 후보"로 보여 주므로,
// 어느 영화가 추천작이 될지 이 시점에는 모른다(pickMovie.ts).
const PICK_SYSTEM = `너는 지금 기분에 맞는 영화를 골라 주는 큐레이터다. 반드시 JSON 하나로만 답한다.
아래 후보 목록의 영화만 고를 수 있다. 번호로 답한다. 목록에 없는 영화는 고르지 않는다.
사용자의 감정과 원하는 것에 어울리는 순서대로 정확히 ${RANKED}편을 고른다.
각 영화: n(후보 번호), title(그 번호의 영화 제목을 목록 그대로), pick_reason(이 영화를 추천하는 이유, 사용자 기분 기준 해요체 한 문장),
skip_reason(이 영화가 지금 기분에 덜 맞는 점. 그 영화가 어떤 영화인지를 쓴다. 해요체 한 문장, 40자 이내, 영화 제목은 넣지 않는다. 화면에 "〈제목〉 이유"로 붙어 보인다).
두 이유 모두 후보 목록에 주어진 글에 있는 내용만 쓴다. 글에 없는 사실(상영 시간, 수위, 배우, 평점, 수상 등)은 쓰지 않는다.
message: 사용자에게 건네는 말 한두 문장. 해요체. 영화 제목은 넣지 않는다.
사용자가 겪은 일을 그대로 되풀이해 쓰지 않는다.
이유는 반드시 그 번호의 영화 글만 보고 쓴다. 다른 번호 영화의 내용과 섞지 않는다.
형식: {"message": "...", "ranked": [{"n": 1, "title": "", "pick_reason": "", "skip_reason": ""}]}`;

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
  const user = `사용자의 감정: ${input.feel} (${input.emotion})\n${input.situation ? `사용자의 상황: ${input.situation}\n` : ""}원하는 것: ${input.directionAsk}\n\n후보 목록\n${list}`;
  const raw = await chatJson<{ message?: unknown; ranked?: unknown }>(PICK_SYSTEM, user, 900, timeoutMs, PICK_EFFORT);

  if (typeof raw.message !== "string" || !Array.isArray(raw.ranked)) throw new AiError("invalid");
  const seen = new Set<number>();
  const ranked: Ranked[] = [];
  for (const r of raw.ranked as { n?: unknown; title?: unknown; pick_reason?: unknown; skip_reason?: unknown }[]) {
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
    if (typeof r.pick_reason !== "string" || typeof r.skip_reason !== "string") continue;
    seen.add(n);
    ranked.push({ index: n - 1, pick_reason: r.pick_reason, skip_reason: r.skip_reason });
  }
  if (!ranked.length) throw new AiError("invalid");
  return { message: raw.message, ranked };
}
