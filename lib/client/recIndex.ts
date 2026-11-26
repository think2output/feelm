// 추천 회차(GA rec_index): 이번 방문에서 몇 번째로 받은 추천인지. 첫 추천이 1 (측정 계획서 4-1).
//
// 새로고침해도 이어지도록 탭 저장소(sessionStorage)에 기억한다. 새로고침으로 1로 돌아가면,
// 두 번째로 받은 추천이 "첫 추천"으로 잡혀 첫 추천 결정률이 실제보다 높게 나온다.
// GA는 30분 동안 움직임이 없으면 방문(세션)을 새로 센다. 여기서도 같은 기준으로 30분이 지나면 1부터 다시 센다.
// (탭을 열어 둔 채 다음 날 다시 쓰면 그것은 새 방문이다)

const KEY = "feelm:rec_index";
const IDLE_MS = 30 * 60 * 1000; // GA 세션이 끊기는 기준과 같은 30분

type Saved = { n: number; at: number };

function read(now: number): number {
  try {
    const raw = window.sessionStorage.getItem(KEY);
    if (!raw) return 0;
    const saved = JSON.parse(raw) as Saved;
    if (typeof saved?.n !== "number" || typeof saved?.at !== "number") return 0;
    return now - saved.at > IDLE_MS ? 0 : saved.n;
  } catch {
    return 0; // 저장소를 못 쓰는 브라우저에서는 새로고침하면 1부터 다시 센다
  }
}

/** 새 추천이 화면에 뜰 때 부른다. 회차를 하나 올리고 그 값을 돌려준다. */
export function nextRecIndex(): number {
  const now = Date.now();
  const n = read(now) + 1;
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify({ n, at: now } satisfies Saved));
  } catch {
    // 기억하지 못할 뿐, 이번 값은 그대로 쓴다
  }
  return n;
}
