import "server-only";

// IP당 분당 20회·하루 100회 제한 (설계 문서 v0 최소 안전장치).
// 지금은 서버 복사본의 메모리에만 세요. 복사본이 여러 개 뜨면 복사본마다 따로 세서 느슨해지므로,
// 실제 로직 단계에서 Supabase로 옮겨요. 서비스 전체 하루 상한(daily_cap)도 그때 붙여요.
const PER_MINUTE = 20;
const PER_DAY = 100;
const MINUTE_MS = 60_000;
const DAY_MS = 24 * 60 * MINUTE_MS;

const hits = new Map<string, number[]>(); // IP → 최근 하루 동안의 요청 시각

export function isRateLimited(ip: string, now = Date.now()): boolean {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < DAY_MS);
  const lastMinute = recent.filter((t) => now - t < MINUTE_MS).length;
  if (lastMinute >= PER_MINUTE || recent.length >= PER_DAY) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}
