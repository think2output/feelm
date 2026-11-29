// 영화 표 검색(DB 함수 호출)이 약속한 모양으로 묻고, 이상한 응답에도 죽지 않는지 확인하는 테스트. 실제 DB는 부르지 않는다.
// 실행: node --import ./lib/server/__tests__/register.mjs --test lib/server/__tests__/movieSearch.test.mjs
import { test, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import { installFakeFetch } from "./fakeFetch.mjs";
import { SearchError, fetchProfiles, searchMovies, searchReady, warmDb } from "../movieSearch.ts";

const RPC = "https://db.test/rest/v1/rpc/match_movies";
const row = (id, extra = {}) => ({
  tmdb_id: id, title: `영화${id}`, year: 2020, vote_count: 100, review_count: 0, ott_cache: ["netflix"],
  direction_scores: { comfort: 0.8 }, theme_levels: {}, sensitive_themes: [], tmdb_keywords: [],
  feel_sim: 0.6, sit_sim: 0.5, dir_sim: 0.7, near_sim: null, ...extra,
});
const q = { feel: [1, 0], situation: [0, 1], direction: [1, 1], near: null };

let fake;
beforeEach(() => {
  process.env.SUPABASE_URL = "https://db.test/"; // 끝에 "/"가 붙어도 주소가 깨지지 않아야 한다
  process.env.SUPABASE_SERVICE_ROLE_KEY = "sb_secret_test";
});
afterEach(() => {
  fake?.restore();
  fake = undefined;
  delete process.env.SUPABASE_URL;
  delete process.env.SUPABASE_SERVICE_ROLE_KEY;
});

test("DB 함수에 벡터 4개를 보내고, 키는 apikey 헤더에만 넣는다", async () => {
  let headers, method;
  fake = installFakeFetch([{ match: (u) => u === RPC, reply: (_u, init) => { headers = new Headers(init.headers); method = init.method; return Response.json([row(1)]); } }]);
  const rows = await searchMovies(q, 1000);
  assert.equal(method, "POST");
  assert.equal(headers.get("apikey"), "sb_secret_test");
  assert.equal(headers.get("authorization"), null); // 새 비밀 키는 Authorization에 넣으면 거절된다
  assert.deepEqual(fake.calls[0].body, { q_feel: "[1,0]", q_situation: "[0,1]", q_direction: "[1,1]", q_near: null });
  assert.equal(rows[0].tmdb_id, 1);
});

test("영화가 1,000편을 넘어도 전부 받는다(배열 하나로 받으므로 줄 수 제한에 걸리지 않는다)", async () => {
  fake = installFakeFetch([{ match: (u) => u === RPC, reply: () => Response.json(Array.from({ length: 1200 }, (_, i) => row(i + 1))) }]);
  assert.equal((await searchMovies(q, 1000)).length, 1200);
});

test("빈 칸(null)은 빈 값으로 바꿔 돌려준다", async () => {
  fake = installFakeFetch([{ match: (u) => u === RPC, reply: () => Response.json([row(1, { theme_levels: null, direction_scores: null, sensitive_themes: null, tmdb_keywords: null, ott_cache: null })]) }]);
  const [m] = await searchMovies(q, 1000);
  assert.deepEqual([m.theme_levels, m.direction_scores, m.sensitive_themes, m.tmdb_keywords, m.ott_cache], [{}, {}, [], [], []]);
  assert.equal(m.themes_unknown, true); // 소재 표시가 없던 영화임을 거르는 쪽에 알려 준다
  fake.restore();
  fake = installFakeFetch([{ match: (u) => u === RPC, reply: () => Response.json([row(1)]) }]);
  assert.equal((await searchMovies(q, 1000))[0].themes_unknown, false);
});

test("DB 오류·시간 초과·배열이 아닌 응답은 SearchError", async () => {
  fake = installFakeFetch([{ match: (u) => u === RPC, reply: () => new Response("x", { status: 500 }) }]);
  await assert.rejects(searchMovies(q, 1000), SearchError);
  fake.restore();
  fake = installFakeFetch([{ match: (u) => u === RPC, reply: () => Response.json({ message: "function not found" }) }]);
  await assert.rejects(searchMovies(q, 1000), SearchError);
  fake.restore();
  fake = installFakeFetch([{ match: (u) => u === RPC, reply: (_u, init) => new Promise((_, rej) => setTimeout(() => rej(init.signal.reason), 100)) }]); // 시간 제한(30ms)보다 늦게 답하는 서버
  await assert.rejects(searchMovies(q, 30), SearchError);
});

test("고른 영화들의 프로필 글을 id 목록으로 한 번에 읽는다", async () => {
  fake = installFakeFetch([{ match: (u) => u.startsWith("https://db.test/rest/v1/movies?"), reply: () => Response.json([{ tmdb_id: 2, situation: "상황", character_feel: "감정", after_feel: "여운" }]) }]);
  const map = await fetchProfiles([1, 2, 3], 1000);
  assert.ok(decodeURIComponent(fake.calls[0].url).includes("tmdb_id=in.(1,2,3)"));
  assert.ok(fake.calls[0].url.includes("select=tmdb_id,situation,character_feel,after_feel"));
  assert.equal(map.get(2).after_feel, "여운");
  assert.equal(map.has(1), false);
});

test("키가 하나라도 없으면 검색할 준비가 안 된 것으로 본다", () => {
  assert.equal(searchReady(), true);
  delete process.env.SUPABASE_SERVICE_ROLE_KEY;
  assert.equal(searchReady(), false);
});

test("DB 깨우기: 가벼운 질문 한 번만 하고, 실패하거나 키가 없어도 오류를 내지 않는다", async () => {
  // 11/29: 서버를 켠 직후·오래 쉰 뒤 첫 DB 검색이 2.6~2.9초 걸려 임시 로직으로 넘어갔다. 첫 화면에서 /api/warm이 미리 깨운다
  fake = installFakeFetch([{ match: (u) => u.startsWith("https://db.test/rest/v1/movies?"), reply: () => Response.json([{ tmdb_id: 1 }]) }]);
  await warmDb();
  assert.equal(fake.calls.length, 1);
  assert.match(fake.calls[0].url, /limit=1/);
  fake.restore();
  fake = installFakeFetch([{ match: () => true, reply: () => new Response("down", { status: 500 }) }]);
  await warmDb(); // 던지지 않는다
  fake.restore();
  delete process.env.SUPABASE_URL;
  fake = installFakeFetch([]);
  await warmDb();
  assert.equal(fake.calls.length, 0); // 키가 없으면 부르지 않는다
});
