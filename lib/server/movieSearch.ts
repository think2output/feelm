import "server-only";
import type { DirectionId, OttId } from "@/types/api";

// 추천 RAG의 DB 쪽 창구. Supabase의 movies 표에 두 가지만 묻는다.
//  1) searchMovies: 사용자 쪽 벡터를 주고, 영화마다 "얼마나 닮았는지" 숫자와 거르는 데 쓸 칸을 받는다(DB 함수 match_movies).
//  2) fetchProfiles: AI에게 보여 줄 영화 몇 편의 프로필 글(상황·인물 감정·본 뒤 감정)을 읽는다.
// 어떤 영화를 빼고 점수를 어떻게 합칠지는 여기서 하지 않는다(movieFilter.ts, movieScore.ts).
// TMDB에서 온 글(overview)은 읽지 않는다: AI에 넣을 수 없는 내용이라 아예 가져오지 않는 편이 안전하다.

/** 영화 한 편의 검색 결과. *_sim은 코사인 유사도(1에 가까울수록 닮음) */
export type MovieRow = {
  tmdb_id: number;
  title: string;
  year: number | null;
  vote_count: number;
  review_count: number;
  ott_cache: OttId[];
  direction_scores: Partial<Record<DirectionId, number>>;
  theme_levels: Record<string, "central" | "brief">; // 소재별로 이야기의 중심인지(central) 잠깐 나오는지(brief)
  themes_unknown: boolean; // 소재 표시가 아직 안 붙은 영화(DB 칸이 null). "해당 소재 없음"({})과 구분해야 거르는 쪽이 조심할 수 있다
  sensitive_themes: string[];
  tmdb_keywords: string[]; // 코드로 거르는 데만 쓴다. AI에 넣지 않는다
  feel_sim: number; // 사용자의 감정 문장 ↔ 등장인물의 감정
  sit_sim: number | null; // 점수에 쓰는 상황 문장 ↔ 영화가 다루는 상황
  dir_sim: number; // 고른 방향의 문장 ↔ 보고 난 뒤 감정
  near_sim: number | null; // 사용자의 실제 경험 문장 ↔ 영화가 다루는 상황 (기록용)
};

export type Profile = { tmdb_id: number; situation: string; character_feel: string; after_feel: string };

/** DB 조회 실패(시간 초과·HTTP 오류·모양 이상). 받는 쪽은 이걸 보고 임시 로직으로 넘어간다 */
export class SearchError extends Error {}

export const searchReady = () => Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);

const baseUrl = () => (process.env.SUPABASE_URL ?? "").replace(/\/+$/, ""); // 끝에 "/"를 붙여 입력해도 주소가 깨지지 않게

/** Supabase REST를 부르고 JSON 배열을 받는다. 실패는 전부 SearchError로 바꾼다 */
async function request(path: string, timeoutMs: number, body?: unknown): Promise<unknown[]> {
  let data: unknown;
  try {
    const res = await fetch(`${baseUrl()}${path}`, {
      method: body === undefined ? "GET" : "POST",
      // 키는 apikey 칸에만 넣는다. 새 비밀 키(sb_secret_…)는 Authorization에 넣으면 거절된다(audienceNotes.ts와 같음)
      headers: { apikey: process.env.SUPABASE_SERVICE_ROLE_KEY ?? "", ...(body === undefined ? {} : { "content-type": "application/json" }) },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!res.ok) throw new SearchError(`http ${res.status}`);
    data = await res.json();
  } catch (e) {
    if (e instanceof SearchError) throw e;
    throw new SearchError(e instanceof Error && e.name === "TimeoutError" ? "timeout" : "network");
  }
  // 함수가 없거나 권한이 없으면 배열 대신 { message } 객체가 온다
  if (!Array.isArray(data)) throw new SearchError("bad shape");
  return data;
}

// pgvector는 벡터를 "[0.1,0.2,…]" 글자로 받는다
const toVector = (v: number[] | null) => (v ? `[${v.join(",")}]` : null);

/** 영화 표 전체(성인물 제외)의 유사도와 거르기용 칸. 비어 있는 칸은 빈 값으로 채워 돌려준다 */
export async function searchMovies(
  q: { feel: number[]; situation: number[] | null; direction: number[]; near: number[] | null },
  timeoutMs: number,
): Promise<MovieRow[]> {
  const rows = await request("/rest/v1/rpc/match_movies", timeoutMs, {
    q_feel: toVector(q.feel),
    q_situation: toVector(q.situation),
    q_direction: toVector(q.direction),
    q_near: toVector(q.near),
  });
  return (rows as MovieRow[]).map((m) => ({
    ...m,
    ott_cache: m.ott_cache ?? [],
    direction_scores: m.direction_scores ?? {},
    theme_levels: m.theme_levels ?? {},
    themes_unknown: m.theme_levels == null,
    sensitive_themes: m.sensitive_themes ?? [],
    tmdb_keywords: m.tmdb_keywords ?? [],
  }));
}

/**
 * DB를 미리 깨운다. 첫 화면이 여는 /api/warm에서 부른다.
 * 서버를 켠 직후나 오래 쉰 뒤 첫 DB 검색은 연결을 새로 맺느라 2.6~2.9초 걸려(평소 0.2초) 검색 단계 예산(6.5초)을 넘겼다(11/29 로컬 실측).
 * 가장 가벼운 질문(1줄) 하나만 한다. 깨우기는 덤이라 실패해도 조용히 넘어간다.
 */
export async function warmDb(): Promise<void> {
  if (!searchReady()) return;
  try {
    await request("/rest/v1/movies?select=tmdb_id&limit=1", 3000);
  } catch {
    // 깨우기 실패는 추천에 영향이 없다. 실제 검색이 다시 시도한다
  }
}

/**
 * 한줄평(audience_notes)이 하나라도 있는 영화 id. 시연 스위치(RECOMMEND_DEMO_NOTES_ONLY)를 켰을 때만 부른다.
 * match_movies(원격에 적용된 DB 함수)를 고치지 않으려고 따로 묻는다. 검색과 동시에 불러 시간을 늘리지 않는다
 */
export async function fetchNoteIds(timeoutMs: number): Promise<Set<number>> {
  const rows = await request("/rest/v1/movies?select=tmdb_id&audience_notes=neq.%7B%7D", timeoutMs);
  return new Set((rows as { tmdb_id: number }[]).map((r) => r.tmdb_id));
}

/** 영화 id 목록의 프로필 글. 표에 없는 id는 결과에 없다 */
export async function fetchProfiles(ids: number[], timeoutMs: number): Promise<Map<number, Profile>> {
  const rows = await request(`/rest/v1/movies?tmdb_id=in.(${ids.join(",")})&select=tmdb_id,situation,character_feel,after_feel`, timeoutMs);
  return new Map((rows as Profile[]).map((p) => [p.tmdb_id, p]));
}
