import "server-only";

// 위기 안내(109)를 보여 준 횟수를 날짜별로 센다 (PRD 1.10.2·측정 계획서 4-4).
// GA로 보내면 같은 사용자의 다른 행동과 이어져 민감한 정보를 짐작할 수 있어서, 서버가 Supabase에 "날짜별 합계"만 남긴다.
// 문장·IP·브라우저 정보는 보내지 않는다.
// 표와 함수는 이미 있다: request_counts의 "crisis:d:<한국 날짜>" 칸 + increment_counters (supabase/migrations/20261125000000).
// 세기에 실패해도 위기 안내는 그대로 나가야 하므로 오류를 던지지 않고 로그에 이유만 남긴다.

const TIMEOUT_MS = 2000;

/** 한국 날짜 기준 칸 이름. 예: crisis:d:2026-11-27 */
export function crisisBucket(now = new Date()): string {
  const kst = new Date(now.getTime() + 9 * 60 * 60 * 1000);
  return `crisis:d:${kst.toISOString().slice(0, 10)}`;
}

export async function countCrisisShown(now = new Date()): Promise<void> {
  const url = process.env.SUPABASE_URL?.replace(/\/+$/, ""); // 끝에 "/"를 붙여 입력해도 주소가 깨지지 않게
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    // 로컬·자동 테스트처럼 DB 키가 없으면 세지 않는다. Vercel에서 키를 빠뜨렸다면 알아챌 수 있게 로그만 남긴다
    if (process.env.VERCEL) console.warn("crisis count skipped: SUPABASE env missing");
    return;
  }

  try {
    const res = await fetch(`${url}/rest/v1/rpc/increment_counters`, {
      method: "POST",
      // 키는 apikey 칸에만 넣는다. 새 비밀 키(sb_secret_…)는 JWT가 아니라 Authorization에 넣으면 거절된다(Supabase 문서).
      // 예전 service_role 키도 apikey 칸만으로 동작한다.
      headers: { apikey: key, "content-type": "application/json" },
      // 위기 합계는 계속 보관하므로 만료 시각은 null
      body: JSON.stringify({ p_buckets: [crisisBucket(now)], p_expires_at: [null] }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) console.warn("crisis count failed: http", res.status);
  } catch (e) {
    console.warn("crisis count failed:", e instanceof Error ? e.name : "unknown");
  }
}
