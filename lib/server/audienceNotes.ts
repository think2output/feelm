import "server-only";

// 추천된 영화의 관객 반응(audience_notes)을 Supabase movies 표에서 읽는다 (PRD 1.10.6 "관객 반응").
// 요약은 추천할 때 만들지 않고 미리 만들어 표에 넣어 둔다(유튜브 리뷰 댓글 → AI 요약, 목록 496편).
// 그래서 여기서는 영화 ID로 한 줄만 읽어 온다. 표에 없는 영화(목록 밖)·요약이 빈 영화는 칸 없음.
// 관객 반응은 있으면 좋은 정보라, 어떤 실패(키 없음·DB 오류·늦음)에도 추천은 그대로 나가야 한다 → 오류를 던지지 않고 undefined.

const TIMEOUT_MS = 1500; // OTT 상세 주소 조회와 동시에 돌려서, 이 안에 끝나면 추천 시간은 늘지 않는다
const MAX_NOTES = 3;
const MAX_CHARS = 40; // 화면이 폰 한 줄 약 23자 기준으로 두 줄까지만 생각해 둔 길이(민주 답변 11/27)

/** 관객 반응 0~3줄. 보여 줄 게 없으면 undefined(화면이 칸을 숨긴다) */
export async function getAudienceNotes(tmdbId: number, timeoutMs = TIMEOUT_MS): Promise<string[] | undefined> {
  const url = process.env.SUPABASE_URL?.replace(/\/+$/, ""); // 끝에 "/"를 붙여 입력해도 주소가 깨지지 않게
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return undefined; // 로컬·자동 테스트처럼 DB 키가 없으면 칸 없이

  try {
    const res = await fetch(`${url}/rest/v1/movies?tmdb_id=eq.${tmdbId}&select=audience_notes`, {
      // 키는 apikey 칸에만 넣는다. 새 비밀 키(sb_secret_…)는 Authorization에 넣으면 거절된다(crisisCount.ts와 같음)
      headers: { apikey: key },
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!res.ok) {
      console.warn("audience notes failed: http", res.status);
      return undefined;
    }
    const rows: unknown = await res.json();
    const raw = Array.isArray(rows) ? (rows[0] as { audience_notes?: unknown } | undefined)?.audience_notes : undefined;
    return clean(raw);
  } catch (e) {
    console.warn("audience notes failed:", e instanceof Error ? e.name : "unknown");
    return undefined;
  }
}

// 표에 넣을 때 이미 검사하지만, 화면과의 약속(types/api.ts: 0~3줄, 한 줄 40자 안)은 마지막으로 서버가 한 번 더 지킨다
function clean(raw: unknown): string[] | undefined {
  if (!Array.isArray(raw)) return undefined;
  const notes = raw
    .filter((n): n is string => typeof n === "string")
    .map((n) => n.trim())
    .filter((n) => n.length > 0 && n.length <= MAX_CHARS)
    .slice(0, MAX_NOTES);
  return notes.length ? notes : undefined;
}
