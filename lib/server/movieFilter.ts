import "server-only";
import type { DirectionId, EmotionId, OttId } from "@/types/api";
import { CARES, DARK_THEMES, WANTS_IT, touchesAny } from "./care";
import type { MovieRow } from "./movieSearch";
import { CARE_TAGS, DARK_TAGS, DEATH_CARES, KEEP_WHEN_WANTED, TENDER, VIOLENCE_CARE } from "./ragConstants";

// 추천 후보에서 빼야 할 영화를 코드로 먼저 거른다 (설계서 4장).
// 원칙: 거르는 일은 전부 코드가 하고, AI에게는 이미 걸러진 후보만 보여 준다.
//       AI 지시문에 "이런 건 빼라"를 길게 적으면 실수가 늘고, 왜 빠졌는지 확인할 수도 없다.
// 왜 필요한가: 유사도가 높다고 보고 싶은 영화는 아니다. 학교 폭력을 당한 사람의 문장과 가장 닮은 영화는 학교 폭력 영화다.
//
// 소재를 보는 칸은 세 개다.
//  - theme_levels: 소재가 이야기의 중심(central)인지 잠깐 나오는지(brief). 가장 믿을 만하다
//  - sensitive_themes: 프로필을 쓸 때 같이 붙인 보조 태그. 빠진 게 있어 보조로만 쓴다
//  - tmdb_keywords: TMDB 키워드(영어). care.ts가 원래 쓰던 낱말 규칙을 그대로 적용한다
// 성폭력·아동학대만은 theme_levels만 본다: 엇갈린 영화를 사람이 다시 판정해 둔 값이라,
// 키워드로 다시 거르면 실제로는 해당 없는 영화(피노키오 등)가 빠진다.

/** 사용자 문장에서 찾은 조심할 상황. 숫자는 care.ts CARES의 자리(0부터) */
export type Cares = {
  cares: number[]; // 거르기에 쓸 상황. 직접 원한 경우에는 자살·자해, 폭력·학대만 남는다
  wantsIt: boolean; // 그런 이야기를 직접 원함("비슷한 이야기 보고 싶다"고 말했거나 "실컷 울기"를 고름)
  byRule: number[]; // 낱말 규칙이 찾은 것 (추적 기록용)
  byAi: number[]; // 나누기 AI가 고른 것 (추적 기록용)
};

/**
 * 낱말 규칙(care.ts)과 나누기 AI가 고른 번호를 합친다. 둘 중 하나만 걸려도 조심할 상황으로 본다.
 * 낱말 규칙은 돌려 말하면("애들이 나만 빼고 논다") 놓치고, AI는 가끔 빼먹어서 둘을 같이 쓴다.
 * aiCare는 지시문에 적은 번호(1~7)라 자리(0~6)로 바꾼다.
 * "비슷한 이야기 보고 싶다"고 말했거나 "실컷 울기" 방향을 골랐으면 직접 원한 것으로 보고 그 상황의 소재를 거르지 않는다.
 * 단 자살·자해 생각과 폭력·학대 피해는 원했더라도 계속 거른다(KEEP_WHEN_WANTED).
 * byRule·byAi에는 거르든 안 거르든 찾은 것을 모두 남긴다(추적 기록에서 무엇이 걸렸는지 보려고).
 */
export function detectCares(text: string, aiCare: number[], direction: DirectionId): Cares {
  const byRule = CARES.map((c, i) => (c.when.test(text) ? i : -1)).filter((i) => i >= 0);
  const byAi = [...new Set(aiCare.map((n) => n - 1).filter((i) => i >= 0 && i < CARES.length))];
  const found = [...new Set([...byRule, ...byAi])].sort((a, b) => a - b);
  const wantsIt = WANTS_IT.test(text) || direction === "cry";
  return { cares: wantsIt ? found.filter((i) => KEEP_WHEN_WANTED.includes(i)) : found, wantsIt, byRule, byAi };
}

export type FilterCtx = {
  emotion: EmotionId;
  direction: DirectionId;
  cares: Cares;
  myOtt: OttId[];
  seenIds: Set<number>; // 이 브라우저에서 최근 추천받은 영화
  dislikedIds: Set<number>; // 싫어요한 영화
};

export type Dropped = { id: number; title: string; why: string };

// 영화 표에 데이터가 있는 OTT. 쿠팡플레이는 TMDB에 데이터가 없어 표에 한 편도 없다
const KNOWN_OTT: OttId[] = ["netflix", "tving", "disney", "wavve", "watcha"];

/** 내 OTT로 거를 것인가. "상관없어요"(빈 배열)이거나 쿠팡플레이만 골랐으면 거르지 않는다(거르면 0편이 된다) */
export function filtersByOtt(myOtt: OttId[]): boolean {
  return myOtt.some((o) => KNOWN_OTT.includes(o));
}

// 성폭력·아동학대는 theme_levels만 보기로 했으므로, 키워드 규칙에서는 이 낱말들을 뺀다
const SEX_CHILD_KEYWORD = /rape|sexual|child abuse|incest|pedophilia|molestation/;

/** 소재 때문에 빼야 하면 이유를, 아니면 null을 돌려준다 */
function themeReason(m: MovieRow, ctx: FilterCtx): string | null {
  const lv = m.theme_levels;
  const tender = TENDER.includes(ctx.emotion);
  const cares = ctx.cares.cares;

  for (const t of ["성폭력", "아동학대"]) {
    if (lv[t] === "central") return `${t} 중심(항상)`;
    if (lv[t] === "brief" && (tender || cares.includes(VIOLENCE_CARE))) return `${t} 잠깐(약한 감정·학대 상황)`;
  }
  // 소재 표시가 아직 안 붙은 영화는 위 확인이 통하지 않는다. 이런 영화만 키워드와 보조 태그로 확인해, 의심되면 뺀다
  if (m.themes_unknown && (m.sensitive_themes.some((t) => t === "성폭력" || t === "아동학대") || m.tmdb_keywords.some((k) => SEX_CHILD_KEYWORD.test(k)))) {
    return "성폭력·아동학대 의심(소재 표시 없음)";
  }

  // 조심할 상황에 걸린 사람에게는 잠깐 나오는 소재도 뺀다(11/28 동훈 결정)
  const careTags = new Set(cares.flatMap((i) => CARE_TAGS[i]));
  for (const t of careTags) if (lv[t] === "brief") return `${t} 잠깐(조심할 상황)`;
  if (cares.some((i) => DEATH_CARES.includes(i)) && (lv["죽음"] === "central" || (!lv["죽음"] && m.sensitive_themes.includes("죽음")))) {
    return "죽음 중심(죽음·투병 상황)";
  }
  // 마음이 약한 감정이면 어두운 소재가 중심인 영화도 뺀다(잠깐 나오는 것까지는 빼지 않는다).
  // "실컷 울기"를 고른 사람은 슬픈 영화를 원한 것이므로 이 규칙을 적용하지 않는다(pickMovie.ts의 임시 로직과 같은 기준)
  const dark = tender && ctx.direction !== "cry";
  for (const t of new Set([...careTags, ...(dark ? DARK_TAGS : [])])) {
    if (lv[t] === "central") return `${t} 중심`;
    if (!lv[t] && m.sensitive_themes.includes(t)) return `${t}(보조 태그)`;
  }
  if (cares.includes(VIOLENCE_CARE) && lv["폭력"] === "central") return "폭력 중심(학대 상황)";
  // 마음이 약한 감정(TENDER)이면 학대가 이야기의 중심인 영화를 뺀다(11/29 동훈 결정, C안). "실컷 울기"를 골라도 뺀다.
  // 가린 비교에서 지치고 외로운 사람에게 남편의 폭행이 중심인 〈빈집〉이 4번 추천됐다.
  // 처음엔 지침·슬픔에서 폭력·학대 중심을 모두 뺐으나(영화 표의 31%), 액션과 〈신데렐라〉 같은 위로 영화까지 빠지고
  // 외로움의 〈빈집〉은 못 막았다. 그래서 폭력은 두고 학대 중심(34편)만 빼고, 나머지는 고르기 AI가 글을 읽고 거른다(ragAi.ts).
  // 근본 해결은 영화 데이터에 "수위" 칸을 두는 것(태그가 〈빈집〉과 〈신데렐라〉를 같은 "학대 중심"으로 표시한다).
  if (tender && lv["학대"] === "central") return "학대 중심(약한 감정)";

  const keywords = [...(dark ? DARK_THEMES : []), ...cares.flatMap((i) => CARES[i].keywords)].filter((k) => !SEX_CHILD_KEYWORD.test(k));
  // 영화 쪽 키워드에서도 그 낱말들을 빼고 본다: 규칙의 "abuse"가 영화의 "child abuse"에 걸리기 때문이다
  const hit = m.tmdb_keywords.find((k) => !SEX_CHILD_KEYWORD.test(k) && touchesAny([k], keywords));
  return hit ? `키워드 ${hit}` : null;
}

/**
 * 영화를 추천해도 되는 것(pool)과 뺀 것(dropped)으로 나눈다.
 * dropped의 이유는 추적 기록에 남겨, 어떤 규칙에 걸려 무엇이 빠졌는지 나중에 확인한다.
 * disliked는 "싫어요만 아니었으면 후보였을 영화"다. 소재나 내 OTT 때문에 어차피 빠질 영화는 넣지 않는다.
 * 그래서 싫어요 확인을 맨 마지막에 한다. 이 목록으로 GA의 excluded_count(싫어요 때문에 뺀 영화 수)를 센다(recommendRag.ts).
 */
export function filterMovies(rows: MovieRow[], ctx: FilterCtx): { pool: MovieRow[]; dropped: Dropped[]; disliked: MovieRow[] } {
  const byOtt = filtersByOtt(ctx.myOtt);
  const pool: MovieRow[] = [];
  const dropped: Dropped[] = [];
  const disliked: MovieRow[] = [];
  for (const m of rows) {
    let why = themeReason(m, ctx);
    if (!why && ctx.seenIds.has(m.tmdb_id)) why = "최근 추천";
    if (!why && byOtt && !m.ott_cache.some((o) => ctx.myOtt.includes(o))) why = "내 OTT에 없음";
    if (!why && ctx.dislikedIds.has(m.tmdb_id)) {
      why = "싫어요";
      disliked.push(m);
    }
    if (why) dropped.push({ id: m.tmdb_id, title: m.title, why });
    else pool.push(m);
  }
  return { pool, dropped, disliked };
}
