import "server-only";

// 추천이 매번 같은 영화로 몰리지 않게 하는 장치 (임시 로직 보강, 11/27).
// AI는 같은 입력에 거의 같은 순서로 후보를 낸다. 1등을 그대로 쓰면 같은 문장에 3번 모두 '패딩턴 2'가 나왔다.
// 그래서 확인을 통과한 후보 중 위쪽 몇 편 안에서 무작위로 고른다. 너무 넓히면 기분에 덜 맞는 영화가 나오므로 3편으로 둔다.
export const TOP_PICKS = 3;

/**
 * 조건(ok)에 맞는 후보 중 위쪽 TOP_PICKS편에서 하나를 무작위로 고른다.
 * 맞는 후보가 없으면 넓힌 조건(fallback)으로 같은 방식으로 고른다. 둘 다 없으면 undefined.
 */
export function pickOne<T>(list: T[], ok: (x: T) => boolean, fallback: (x: T) => boolean, rnd: () => number = Math.random): T | undefined {
  const primary = list.filter(ok);
  const pool = primary.length ? primary : list.filter(fallback);
  if (!pool.length) return undefined;
  return pool[Math.floor(rnd() * Math.min(TOP_PICKS, pool.length))];
}
