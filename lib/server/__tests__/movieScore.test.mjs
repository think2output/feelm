// 추천 점수(방향·감정·경험 순위를 합침)와 AI에게 보여 줄 후보 뽑기를 확인하는 테스트.
// 실행: node --import ./lib/server/__tests__/register.mjs --test lib/server/__tests__/movieScore.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { sampleCandidates, scoreMovies, strongCount, weightsFor } from "../movieScore.ts";

const movie = (id, extra = {}) => ({
  tmdb_id: id, title: `영화${id}`, year: 2020, vote_count: 100, review_count: 0, ott_cache: ["netflix"],
  direction_scores: { comfort: 0.5, rest: 0.5, stay: 0.5 }, theme_levels: {}, sensitive_themes: [], tmdb_keywords: [],
  feel_sim: 0.5, sit_sim: 0.5, dir_sim: 0.5, near_sim: null, ...extra,
});
const near = (a, b) => Math.abs(a - b) < 1e-9;
const sum = (w) => w.dir + w.feel + w.sit;
/** 정해 둔 값을 차례로 내는 가짜 무작위 */
const seq = (values) => { let i = 0; return () => values[i++ % values.length]; };

test("비중: 경험 문장이 있으면 방향별 표 그대로", () => {
  assert.deepEqual(weightsFor("stay", "experience"), { dir: 0.4, feel: 0.3, sit: 0.3 });
});

test("비중: 조심할 상황이면 필요한 것 문장이 0.25, 나머지를 방향·감정이 원래 비율로 나눈다", () => {
  const w = weightsFor("comfort", "seed");
  assert.ok(near(w.sit, 0.25) && near(sum(w), 1));
  assert.ok(near(w.dir / w.feel, 0.55 / 0.3));
});

test("비중: 경험이 없으면 경험 몫을 방향·감정이 원래 비율로 나눈다", () => {
  const rest = weightsFor("rest", "none");
  assert.ok(near(rest.dir, 0.8) && near(rest.feel, 0.2) && near(rest.sit, 0));
  const w = weightsFor("stay", "none");
  assert.ok(near(w.sit, 0) && near(sum(w), 1) && near(w.dir / w.feel, 0.4 / 0.3));
});

test("방향 점수와 유사도가 모두 높은 영화가 1등이다", () => {
  const scored = scoreMovies([movie(1), movie(2, { direction_scores: { stay: 0.9 }, feel_sim: 0.8, sit_sim: 0.8, dir_sim: 0.8 }), movie(3)], "stay", "experience");
  assert.equal(scored[0].row.tmdb_id, 2);
  assert.ok(near(scored[0].score, 1)); // 모든 항목에서 후보 중 가장 높으면 1점
});

test("벗어나는 방향(rest)에서는 상황이 닮은 정도가 순위에 영향을 주지 않는다", () => {
  const scored = scoreMovies([movie(1, { sit_sim: 0.9 }), movie(2, { feel_sim: 0.6 })], "rest", "experience");
  assert.equal(scored[0].row.tmdb_id, 2);
});

test("방향 점수가 없는 영화·상황 유사도가 없는 영화도 0으로 계산한다", () => {
  const scored = scoreMovies([movie(1, { direction_scores: {}, sit_sim: null }), movie(2)], "stay", "experience");
  assert.equal(scored.length, 2);
  assert.equal(scored[0].row.tmdb_id, 2);
  assert.ok(scored.every((s) => Number.isFinite(s.score)));
});

test("점수를 가장 크게 끌어올린 항목을 알려 준다(추적 기록용)", () => {
  const [top] = scoreMovies([movie(1, { feel_sim: 0.9 }), movie(2), movie(3)], "stay", "experience");
  assert.equal(top.row.tmdb_id, 1);
  assert.equal(top.lifted, "감정");
});

test("후보 뽑기: 점수 위쪽 30편 안에서 12편을 겹치지 않게 뽑아 점수 높은 순으로 준다", () => {
  const scored = scoreMovies(Array.from({ length: 40 }, (_, i) => movie(i + 1, { feel_sim: 1 - i / 100 })), "stay", "experience");
  const top30 = new Set(scored.slice(0, 30).map((s) => s.row.tmdb_id));
  const picked = sampleCandidates(scored, seq([0.1, 0.5, 0.9, 0.3, 0.7]));
  assert.equal(picked.length, 12);
  assert.equal(new Set(picked.map((s) => s.row.tmdb_id)).size, 12);
  assert.ok(picked.every((s) => top30.has(s.row.tmdb_id)));
  assert.deepEqual(picked.map((s) => s.score), [...picked.map((s) => s.score)].sort((a, b) => b - a));
});

test("후보 뽑기: 같은 문장에도 매번 같은 12편이 나오지 않는다", () => {
  const scored = scoreMovies(Array.from({ length: 40 }, (_, i) => movie(i + 1, { feel_sim: 1 - i / 100 })), "stay", "experience");
  const ids = (rnd) => sampleCandidates(scored, rnd).map((s) => s.row.tmdb_id).join(",");
  assert.notEqual(ids(seq([0.05, 0.1])), ids(seq([0.95, 0.8])));
});

test("후보 뽑기: 평가 수가 많은 유명한 영화는 12편 중 6편까지만", () => {
  const rows = Array.from({ length: 40 }, (_, i) => movie(i + 1, { feel_sim: 1 - i / 100, vote_count: i < 20 ? 20000 : 100 }));
  const picked = sampleCandidates(scoreMovies(rows, "stay", "experience"), seq([0.01, 0.02, 0.03]));
  assert.equal(picked.length, 12);
  assert.ok(picked.filter((s) => s.row.vote_count >= 10000).length <= 6);
});

test("후보 뽑기: 유명한 영화뿐이면 한도를 넘겨서라도 채우고, 후보가 12편보다 적으면 있는 만큼 준다", () => {
  const famous = Array.from({ length: 20 }, (_, i) => movie(i + 1, { vote_count: 20000, feel_sim: 1 - i / 100 }));
  assert.equal(sampleCandidates(scoreMovies(famous, "stay", "experience"), seq([0.5])).length, 12);
  const few = Array.from({ length: 8 }, (_, i) => movie(i + 1));
  assert.equal(sampleCandidates(scoreMovies(few, "stay", "experience"), seq([0.5])).length, 8);
  assert.deepEqual(sampleCandidates([], seq([0.5])), []);
});

test("방향 점수가 0.5 이상인 후보만 센다(임시 로직으로 넘길지 정하는 수)", () => {
  assert.equal(strongCount([movie(1, { direction_scores: { stay: 0.5 } }), movie(2, { direction_scores: { stay: 0.49 } }), movie(3, { direction_scores: {} })], "stay"), 1);
});
