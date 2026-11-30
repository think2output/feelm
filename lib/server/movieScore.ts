import "server-only";
import type { DirectionId } from "@/types/api";
import type { MovieRow } from "./movieSearch";
import { AI_CANDIDATES, BLOCKBUSTER_MAX, BLOCKBUSTER_VOTES, MIN_DIRECTION_SCORE, SAMPLE_POOL, SEED_WEIGHT, WEIGHTS } from "./ragConstants";

// 걸러지고 남은 영화에 점수를 매기고, AI에게 보여 줄 후보를 뽑는다 (설계서 5장).
//
// 점수 = 방향 비중 × (방향 점수 순위 + 방향 문장과 본 뒤 감정의 닮음 순위) ÷ 2
//      + 감정 비중 × 감정 문장과 인물 감정의 닮음 순위
//      + 경험 비중 × 상황 문장과 영화 상황의 닮음 순위
//
// 왜 숫자 그대로가 아니라 "순위"로 합치나:
//  - 유사도는 어떤 문장이든 0.5~0.8 사이에 몰려 있어 차이가 작고, 방향 점수는 0~1에 넓게 퍼져 있다. 그대로 더하면 방향 점수만 남는다.
//  - 방향 점수는 프로필을 쓴 AI 모델이 여러 종류라 기준이 조금씩 다르다. 절대 숫자로 자르기보다 후보 안에서의 순서를 보는 편이 안전하다.

export type Scored = {
  row: MovieRow;
  score: number; // 0~1. 모든 항목에서 후보 중 가장 높으면 1
  parts: { dir: number; feel: number; sit: number }; // 항목별 순위(0~1), 비중을 곱하기 전
  lifted: "방향" | "감정" | "경험"; // 이 영화를 가장 크게 끌어올린 항목 (추적 기록용)
};

/** 상황 자리에 무엇을 쓰는가. experience: 사용자의 경험 문장 / seed: 조심할 상황의 "필요한 것" 문장 / none: 경험이 없는 문장 */
export type ScoreMode = "experience" | "seed" | "none";

/** 방향과 경우에 맞는 비중. 합은 항상 1이다 */
export function weightsFor(direction: DirectionId, mode: ScoreMode): { dir: number; feel: number; sit: number } {
  const base = WEIGHTS[direction];
  if (mode === "experience") return { ...base };
  // 상황 몫을 정해 두고(seed면 0.25, 없으면 0), 나머지를 방향·감정이 원래 비율대로 나눠 갖는다
  const sit = mode === "seed" ? SEED_WEIGHT : 0;
  const scale = (1 - sit) / (base.dir + base.feel);
  return { dir: base.dir * scale, feel: base.feel * scale, sit };
}

/** 값 목록을 0~1 순위로 바꾼다: 그 값보다 작은 값이 후보 중 몇 %인가. 같은 값은 같은 순위, 후보가 1편이면 1 */
function ranks(values: number[]): number[] {
  if (values.length <= 1) return values.map(() => 1);
  const sorted = [...values].sort((a, b) => a - b);
  return values.map((x) => {
    let lo = 0;
    let hi = sorted.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (sorted[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    return lo / (sorted.length - 1);
  });
}

/** 후보 안 순위로 바꿔 합친 점수. 높은 순으로 돌려준다 */
export function scoreMovies(pool: MovieRow[], direction: DirectionId, mode: ScoreMode): Scored[] {
  const w = weightsFor(direction, mode);
  const dirScore = ranks(pool.map((m) => m.direction_scores[direction] ?? 0));
  const dirSim = ranks(pool.map((m) => m.dir_sim));
  const feel = ranks(pool.map((m) => m.feel_sim));
  const sit = ranks(pool.map((m) => m.sit_sim ?? 0));
  return pool
    .map((row, i): Scored => {
      const parts = { dir: (dirScore[i] + dirSim[i]) / 2, feel: feel[i], sit: w.sit > 0 ? sit[i] : 0 };
      // 비중이 0인 항목은 끌어올린 게 아니므로 빼고, 순위가 가장 높은 항목을 고른다
      const lifted = (
        [
          ["방향", parts.dir, w.dir],
          ["감정", parts.feel, w.feel],
          ["경험", parts.sit, w.sit],
        ] as const
      )
        .filter(([, , weight]) => weight > 0)
        .sort((a, b) => b[1] - a[1])[0][0];
      return { row, score: w.dir * parts.dir + w.feel * parts.feel + w.sit * parts.sit, parts, lifted };
    })
    .sort((a, b) => b.score - a.score);
}

/**
 * AI에게 보여 줄 후보를 뽑는다: 점수 위쪽 SAMPLE_POOL편에서 점수에 비례한 무작위로 AI_CANDIDATES편.
 * 위쪽 12편을 그대로 주면 같은 문장에 늘 같은 후보가 가고 결국 같은 영화가 나온다("추천이 늘 비슷하다"는 피드백).
 * 평가 수가 많은 유명한 영화는 BLOCKBUSTER_MAX편까지만 넣는다: 추가한 외국 영화가 유명한 순서라 히어로물·애니메이션이 몰린다.
 * 다만 남은 후보가 유명한 영화뿐이면 한도를 넘겨서라도 채운다. 결과는 점수 높은 순.
 */
export function sampleCandidates(scored: Scored[], rnd: () => number = Math.random): Scored[] {
  const left = scored.slice(0, SAMPLE_POOL);
  const picked: Scored[] = [];
  const famous = (s: Scored) => s.row.vote_count >= BLOCKBUSTER_VOTES;
  while (picked.length < AI_CANDIDATES && left.length) {
    const capped = picked.filter(famous).length >= BLOCKBUSTER_MAX;
    const allowed = capped ? left.filter((s) => !famous(s)) : left;
    const from = allowed.length ? allowed : left;
    // 점수가 높을수록 뽑힐 확률이 높다. 점수가 모두 0이어도 뽑히도록 아주 작은 값을 더한다
    const total = from.reduce((sum, s) => sum + s.score + 1e-6, 0);
    let at = rnd() * total;
    let chosen = from[from.length - 1];
    for (const s of from) {
      at -= s.score + 1e-6;
      if (at < 0) {
        chosen = s;
        break;
      }
    }
    picked.push(chosen);
    left.splice(left.indexOf(chosen), 1);
  }
  return picked.sort((a, b) => b.score - a.score);
}

/** 고른 방향에 어느 정도 맞는(방향 점수 MIN_DIRECTION_SCORE 이상) 후보 수. 이게 적으면 임시 로직으로 넘어간다 */
export function strongCount(pool: MovieRow[], direction: DirectionId): number {
  return pool.filter((m) => (m.direction_scores[direction] ?? 0) >= MIN_DIRECTION_SCORE).length;
}
