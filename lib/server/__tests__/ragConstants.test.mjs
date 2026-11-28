// 추천 RAG의 규칙 표(방향별 비중, 방향 문장)와 미리 만들어 둔 벡터가 약속한 모양인지 확인하는 테스트.
// 실행: node --import ./lib/server/__tests__/register.mjs --test lib/server/__tests__/ragConstants.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { CARES } from "../care.ts";
import { CARE_TAGS, DIRECTION_TEXT, WEIGHTS } from "../ragConstants.ts";
import { DIRECTION_VECS, SEED_VECS } from "../ragVectors.ts";

const DIRS = ["cry", "comfort", "shift", "stay", "rest", "energy", "laugh", "thrill", "vent", "think"];
const unit = (v) => v.length === 512 && Math.abs(Math.hypot(...v) - 1) < 0.001;

test("방향 10개 모두 비중의 합이 1이다", () => {
  for (const d of DIRS) {
    const w = WEIGHTS[d];
    assert.ok(Math.abs(w.dir + w.feel + w.sit - 1) < 1e-9, d);
  }
});

test("방향 문장은 실험으로 정한 문장 그대로다", () => {
  assert.equal(DIRECTION_TEXT.cry, "실컷 울 수 있는 영화");
  assert.equal(DIRECTION_TEXT.thrill, "숨죽이고 빠져들어 긴장감과 짜릿함을 느낀다");
  assert.deepEqual(Object.keys(DIRECTION_TEXT).sort(), [...DIRS].sort());
});

test("방향 벡터 10개와 필요한 것 문장 벡터 7개는 512차원이고 길이가 1이다", () => {
  for (const d of DIRS) assert.ok(unit(DIRECTION_VECS[d]), d);
  assert.equal(SEED_VECS.length, 7);
  SEED_VECS.forEach((v, i) => assert.ok(unit(v), `seed ${i}`));
});

test("조심할 상황마다 거를 소재가 하나씩 짝지어져 있다", () => {
  assert.equal(CARE_TAGS.length, CARES.length);
  assert.equal(SEED_VECS.length, CARES.length);
});
