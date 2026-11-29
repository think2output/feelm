// 추천 후보에서 빼야 할 영화(아픈 소재·이미 본 영화·내 OTT 밖)를 규칙대로 빼는지 확인하는 테스트.
// 실행: node --import ./lib/server/__tests__/register.mjs --test lib/server/__tests__/movieFilter.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { detectCares, filterMovies, filtersByOtt } from "../movieFilter.ts";

let nextId = 1;
const movie = (extra = {}) => ({
  tmdb_id: nextId++, title: "영화", year: 2020, vote_count: 100, review_count: 0, ott_cache: ["netflix"],
  direction_scores: { comfort: 0.8 }, theme_levels: {}, sensitive_themes: [], tmdb_keywords: [],
  feel_sim: 0.6, sit_sim: 0.5, dir_sim: 0.7, near_sim: null, ...extra,
});
const noCare = { cares: [], wantsIt: false, byRule: [], byAi: [] };
const care = (...cares) => ({ cares, wantsIt: false, byRule: cares, byAi: [] });
const ctx = (extra = {}) => ({ emotion: "happy", direction: "laugh", cares: noCare, myOtt: [], seenIds: new Set(), dislikedIds: new Set(), ...extra });
/** 이 영화가 남는가 */
const kept = (m, c) => filterMovies([m], c).pool.length === 1;

test("성폭력·아동학대가 중심인 영화는 감정·방향·사용자의 바람과 상관없이 항상 뺀다", () => {
  const wants = { cares: [], wantsIt: true, byRule: [], byAi: [] };
  assert.equal(kept(movie({ theme_levels: { 성폭력: "central" } }), ctx()), false);
  assert.equal(kept(movie({ theme_levels: { 아동학대: "central" } }), ctx({ direction: "cry", cares: wants })), false);
});

test("성폭력·아동학대가 잠깐 나오는 영화는 마음이 약한 감정이거나 폭력·학대 상황일 때만 뺀다", () => {
  const m = () => movie({ theme_levels: { 성폭력: "brief" } });
  assert.equal(kept(m(), ctx({ emotion: "happy" })), true);
  assert.equal(kept(m(), ctx({ emotion: "sad", direction: "comfort" })), false);
  assert.equal(kept(m(), ctx({ emotion: "happy", cares: care(5) })), false);
});

test("성폭력·아동학대는 TMDB 키워드나 보조 태그로 다시 거르지 않는다", () => {
  assert.equal(kept(movie({ tmdb_keywords: ["child abuse", "rape"], sensitive_themes: ["성폭력"] }), ctx({ emotion: "sad", direction: "comfort", cares: care(5) })), true);
});

test("마음이 약한 감정이면 자살·우울한 결말이 중심인 영화를 세 칸 어디에 적혀 있든 뺀다", () => {
  const sad = ctx({ emotion: "sad", direction: "comfort" });
  assert.equal(kept(movie({ theme_levels: { 자살: "central" } }), sad), false);
  assert.equal(kept(movie({ sensitive_themes: ["우울한 결말"] }), sad), false);
  assert.equal(kept(movie({ tmdb_keywords: ["suicide attempt"] }), sad), false);
  assert.equal(kept(movie({ theme_levels: { 자살: "brief" } }), sad), true); // 잠깐 나오는 것까지는 빼지 않는다
});

test("실컷 울고 싶다(cry)고 하면 어두운 소재를 빼지 않는다", () => {
  const cry = ctx({ emotion: "sad", direction: "cry", cares: { cares: [], wantsIt: true, byRule: [], byAi: [] } });
  assert.equal(kept(movie({ theme_levels: { 자살: "central" } }), cry), true);
  assert.equal(kept(movie({ sensitive_themes: ["우울한 결말"] }), cry), true);
});

test("조심할 상황(사별)에 걸리면 그 소재가 잠깐 나오는 영화와 죽음이 중심인 영화도 뺀다", () => {
  const lost = ctx({ emotion: "sad", direction: "stay", cares: care(1) });
  for (const extra of [
    { theme_levels: { 사별: "brief" } },
    { theme_levels: { 투병: "brief" } }, // 엄마가 입원한 영화(이웃집 토토로)가 사별한 사람에게 올라왔다
    { theme_levels: { 죽음: "central" } },
    { sensitive_themes: ["죽음"] }, // theme_levels가 빈 영화는 보조 태그로 확인
    { tmdb_keywords: ["death of mother"] },
  ]) {
    assert.equal(kept(movie(extra), lost), false, JSON.stringify(extra));
    assert.equal(kept(movie(extra), ctx({ emotion: "happy" })), true, `상황 없음 ${JSON.stringify(extra)}`);
  }
});

test("폭력이 중심인 영화는 폭력·학대 상황에서만 뺀다(액션까지 빠지지 않게)", () => {
  const m = () => movie({ theme_levels: { 폭력: "central" } });
  assert.equal(kept(m(), ctx({ emotion: "sad", direction: "comfort" })), true);
  assert.equal(kept(m(), ctx({ emotion: "sad", direction: "comfort", cares: care(5) })), false);
});

test("마음이 약한 감정이면 학대가 중심인 영화를 '실컷 울기'여도 뺀다(11/29: 외로운 사람에게 〈빈집〉이 추천됨)", () => {
  const m = () => movie({ theme_levels: { 학대: "central" } });
  for (const emotion of ["sad", "tired", "anxious", "lonely", "listless"]) assert.equal(kept(m(), ctx({ emotion, direction: "comfort" })), false, emotion);
  assert.equal(kept(m(), ctx({ emotion: "sad", direction: "cry" })), false);
  assert.equal(kept(m(), ctx({ emotion: "happy", direction: "comfort" })), true);
  assert.equal(kept(movie({ theme_levels: { 학대: "brief" } }), ctx({ emotion: "lonely", direction: "comfort" })), true);
});

test("키워드는 낱말 단위로 본다(pet이 competition에 걸리지 않는다)", () => {
  const pet = ctx({ emotion: "sad", direction: "comfort", cares: care(0) });
  assert.equal(kept(movie({ tmdb_keywords: ["competition"] }), pet), true);
  assert.equal(kept(movie({ tmdb_keywords: ["death of pet"] }), pet), false);
});

test("조심할 상황은 낱말 규칙과 AI가 고른 번호 중 하나만 걸려도 잡는다", () => {
  assert.deepEqual(detectCares("지난달에 엄마가 돌아가셨어", [], "stay"), { cares: [1], wantsIt: false, byRule: [1], byAi: [] });
  // 돌려 말하면 낱말 규칙은 놓친다. AI가 고른 번호(1부터)를 자리(0부터)로 바꿔 합친다
  assert.deepEqual(detectCares("반 애들이 나만 빼고 놀아", [5], "comfort"), { cares: [4], wantsIt: false, byRule: [], byAi: [4] });
  assert.deepEqual(detectCares("그냥 우울해", [], "comfort").cares, []);
});

test("비슷한 이야기를 보고 싶다고 하면 그 상황의 소재를 거르지 않는다(무엇이 걸렸는지는 기록에 남긴다)", () => {
  const c = detectCares("엄마가 돌아가셨는데 비슷한 이야기 보면서 실컷 울고 싶어", [2], "cry");
  assert.deepEqual(c, { cares: [], wantsIt: true, byRule: [1], byAi: [1] });
  assert.equal(kept(movie({ theme_levels: { 사별: "central", 죽음: "central" } }), ctx({ emotion: "sad", direction: "cry", cares: c })), true);
  // 말로 하지 않아도 "실컷 울기"(cry) 방향을 골랐으면 직접 원한 것으로 본다
  const cryOnly = detectCares("지난달에 엄마가 돌아가셨어", [], "cry");
  assert.deepEqual([cryOnly.cares, cryOnly.wantsIt, cryOnly.byRule], [[], true, [1]]);
  assert.equal(kept(movie({ theme_levels: { 사별: "central" } }), ctx({ emotion: "sad", direction: "cry", cares: cryOnly })), true);
});

test("직접 원했어도 자살·자해와 폭력·학대 상황의 소재는 계속 거른다", () => {
  // 임시 로직도 이 경우 키워드로 걸렀다. 죽고 싶다는 사람에게 울 영화로 자살 영화를 권하면 안 된다
  const c = detectCares("죽고 싶어", [], "cry");
  assert.deepEqual([c.cares, c.wantsIt], [[3], true]);
  const cry = ctx({ emotion: "sad", direction: "cry", cares: c });
  assert.equal(kept(movie({ theme_levels: { 자살: "central" } }), cry), false);
  assert.equal(kept(movie({ tmdb_keywords: ["suicide"] }), cry), false);
  const abused = detectCares("어릴 때 학대당했는데 비슷한 이야기 보고 싶어", [6], "comfort");
  assert.deepEqual(abused.cares, [5]);
  assert.equal(kept(movie({ theme_levels: { 학대: "central" } }), ctx({ emotion: "sad", direction: "comfort", cares: abused })), false);
});

test("비슷한 이야기를 원해도, 마음이 약한 감정이고 울기 방향이 아니면 어두운 소재는 뺀다", () => {
  const c = detectCares("요즘 너무 우울해서 공감되는 영화 보고 싶어", [], "comfort");
  assert.equal(c.wantsIt, true);
  assert.equal(kept(movie({ theme_levels: { 자살: "central" } }), ctx({ emotion: "sad", direction: "comfort", cares: c })), false);
});

test("소재 표시가 아직 안 붙은 영화는 키워드·보조 태그로 성폭력·아동학대를 확인해 뺀다", () => {
  const unknown = (extra) => movie({ themes_unknown: true, ...extra });
  assert.equal(kept(unknown({ tmdb_keywords: ["rape"] }), ctx()), false);
  assert.equal(kept(unknown({ sensitive_themes: ["아동학대"] }), ctx()), false);
  assert.equal(kept(unknown({}), ctx()), true);
  // 소재 표시가 붙은 영화는 그 표시만 믿는다(키워드만 있고 실제로는 해당 없는 영화가 빠지지 않게)
  assert.equal(kept(movie({ tmdb_keywords: ["rape"] }), ctx()), true);
});

test("최근 추천받은 영화와 싫어요한 영화를 빼고, 싫어요만 아니었으면 후보였을 영화를 따로 알려 준다", () => {
  const a = movie(), b = movie(), c = movie();
  const r = filterMovies([a, b, c], ctx({ seenIds: new Set([a.tmdb_id]), dislikedIds: new Set([b.tmdb_id]) }));
  assert.deepEqual(r.pool.map((m) => m.tmdb_id), [c.tmdb_id]);
  assert.deepEqual(r.disliked.map((m) => m.tmdb_id), [b.tmdb_id]);
  // 다른 이유(소재·내 OTT)로 어차피 빠질 영화는 싫어요 때문에 빠진 것이 아니다
  const other = movie({ ott_cache: ["netflix"] }), dark = movie({ theme_levels: { 성폭력: "central" } });
  const r2 = filterMovies([other, dark], ctx({ myOtt: ["tving"], dislikedIds: new Set([other.tmdb_id, dark.tmdb_id]) }));
  assert.deepEqual(r2.disliked, []);
  assert.deepEqual(r.dropped.map((d) => d.why), ["최근 추천", "싫어요"]);
});

test("고른 OTT에 없는 영화를 뺀다. 상관없어요·쿠팡만 고른 경우는 OTT로 거르지 않는다", () => {
  const m = () => movie({ ott_cache: ["netflix"] });
  assert.equal(kept(m(), ctx({ myOtt: ["tving"] })), false);
  assert.equal(kept(m(), ctx({ myOtt: ["tving", "netflix"] })), true);
  assert.equal(kept(m(), ctx({ myOtt: [] })), true);
  assert.equal(kept(m(), ctx({ myOtt: ["coupang"] })), true); // 쿠팡플레이는 데이터가 없어 거르면 0편이 된다
  assert.deepEqual([filtersByOtt([]), filtersByOtt(["coupang"]), filtersByOtt(["coupang", "tving"])], [false, false, true]);
});

test("빠진 영화마다 이유를 남긴다(추적 기록용)", () => {
  const r = filterMovies([movie({ title: "가", theme_levels: { 성폭력: "central" } })], ctx());
  assert.equal(r.dropped[0].title, "가");
  assert.match(r.dropped[0].why, /성폭력/);
});
