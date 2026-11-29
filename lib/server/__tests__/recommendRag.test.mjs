// 추천 RAG의 전체 흐름(나누기 → 임베딩 → 영화 표 검색 → 거르기·점수 → AI가 고르기)을 가짜 외부 서비스로 확인하는 테스트.
// 특히 "언제 임시 로직으로 넘어가고 언제 오류로 끝나는지", "사용자 문장 원문이 새어 나가지 않는지"를 본다.
// 실행: node --import ./lib/server/__tests__/register.mjs --test lib/server/__tests__/recommendRag.test.mjs
import { test, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { installFakeFetch } from "./fakeFetch.mjs";
import { ragCandidates, ragReady } from "../recommendRag.ts";
import { SEED_VECS } from "../ragVectors.ts";

const OPENAI = "https://api.openai.com/v1/chat/completions";
const GATEWAY = "https://ai-gateway.vercel.sh/v1/embeddings";
const RPC = "https://db.test/rest/v1/rpc/match_movies";
const TEXT = "이직한 회사에 아는 사람이 없어서 점심마다 외로워";
const ASK = "지금 기분에 공감하며 곁에 머무는 영화";

/** 영화 40편: 번호가 작을수록 더 닮았다. 모두 넷플릭스, 20번까지는 티빙에도 있다 */
const movies = (change = () => ({})) =>
  Array.from({ length: 40 }, (_, i) => ({
    tmdb_id: i + 1, title: `영화${i + 1}`, year: 2000 + i, vote_count: 100, review_count: 0,
    ott_cache: i < 20 ? ["netflix", "tving"] : ["netflix"],
    direction_scores: { stay: 0.8, comfort: 0.8, cry: 0.8 }, theme_levels: {}, sensitive_themes: [], tmdb_keywords: [],
    feel_sim: 0.8 - i / 100, sit_sim: 0.7 - i / 100, dir_sim: 0.75 - i / 100, near_sim: 0.6 - i / 100,
    ...change(i),
  }));
/** i번째 칸만 1인 벡터. 문장마다 다른 벡터가 나와야 어느 문장이 어디로 갔는지 확인할 수 있다 */
const vec = (i) => Array.from({ length: 512 }, (_, k) => (k === i ? 1 : 0));
const chat = (content) => Response.json({ choices: [{ message: { content: typeof content === "string" ? content : JSON.stringify(content) } }] });
const isSplit = (init) => JSON.parse(init.body).messages[0].content.includes("나눈다");
const goodPick = { message: "곁에 있어 줄게요.", ranked: [1, 2, 3, 4, 5].map((n) => ({ n, pick_reason: `추천 이유 ${n}`, skip_reason: `잔잔해서 보다가 늘어질 것 같아요 ${n}`, skip_user: `보다가 늘어질 것 같아요 ${n}` })) };

/** 가짜 외부 서비스 한 벌. 바꾸고 싶은 것만 넘긴다 */
function world(o = {}) {
  const split = o.split ?? { feel: "점심마다 외롭다.", situation: "새 직장에 아는 사람이 없어 혼자 지낸다.", care: [] };
  return installFakeFetch([
    { match: (u) => u === OPENAI, reply: (_u, init) => (isSplit(init) ? (o.splitReply?.() ?? chat(split)) : (o.pickReply?.(init) ?? chat(o.pick ?? goodPick))) },
    { match: (u) => u === GATEWAY, reply: (_u, init) => o.embedReply?.() ?? Response.json({ data: JSON.parse(init.body).input.map((_, i) => ({ embedding: vec(i) })) }) },
    { match: (u) => u === RPC, reply: () => o.rpcReply?.() ?? Response.json(o.movies ?? movies()) },
    // 시연 스위치: 한줄평이 있는 영화 id 목록
    { match: (u) => u.includes("audience_notes=neq"), reply: () => Response.json((o.noteIds ?? []).map((id) => ({ tmdb_id: id }))) },
    {
      match: (u) => u.startsWith("https://db.test/rest/v1/movies?"),
      reply: (u) => o.profilesReply?.() ?? Response.json(decodeURIComponent(u).match(/in\.\(([^)]*)\)/)[1].split(",").map((id) => ({ tmdb_id: Number(id), situation: `상황${id}`, character_feel: `인물${id}`, after_feel: `여운${id}` }))),
    },
  ]);
}
const count = (fake, url) => fake.calls.filter((c) => (url.endsWith("?") ? c.url.startsWith(url) : c.url === url)).length;
const req = (extra = {}) => ({ text: TEXT, emotion: "lonely", direction: "stay", my_ott: [], ...extra });
const run = (r = req(), opts) => { const now = Date.now(); return ragCandidates(r, ASK, now, now + 15000, opts); };

let fake, traceDir;
const KEYS = { OPENAI_API_KEY: "k", AI_GATEWAY_API_KEY: "k", SUPABASE_URL: "https://db.test", SUPABASE_SERVICE_ROLE_KEY: "k", RECOMMEND_ENGINE: "rag" };
beforeEach(() => {
  Object.assign(process.env, KEYS);
  delete process.env.RECOMMEND_TRACE_DIR;
  delete process.env.VERCEL;
  traceDir = fs.mkdtempSync(path.join(os.tmpdir(), "feelm-rag-"));
});
afterEach(() => {
  fake?.restore();
  fake = undefined;
  for (const k of [...Object.keys(KEYS), "RECOMMEND_TRACE_DIR", "VERCEL", "RECOMMEND_DEMO_NOTES_ONLY"]) delete process.env[k];
  fs.rmSync(traceDir, { recursive: true, force: true });
});

test("켜는 조건: RECOMMEND_ENGINE=rag이고 임베딩·DB 키가 모두 있을 때만", () => {
  assert.equal(ragReady(), true);
  process.env.RECOMMEND_ENGINE = "llm";
  assert.equal(ragReady(), false);
  process.env.RECOMMEND_ENGINE = "rag";
  delete process.env.AI_GATEWAY_API_KEY;
  assert.equal(ragReady(), false);
});

test("정상: 영화 표에 있는 영화 5편을 순위·이유와 함께 돌려주고, 외부 호출은 AI 2번·임베딩 1번·DB 2번이다", async () => {
  fake = world();
  const r = await run();
  assert.equal(r.kind, "ok");
  assert.equal(r.message, "곁에 있어 줄게요.");
  assert.equal(r.candidates.length, 5);
  assert.ok(r.candidates.every((c) => c.id >= 1 && c.id <= 40 && c.title === `영화${c.id}`));
  assert.deepEqual([r.candidates[0].pick_reason, r.candidates[0].skip_reason], ["추천 이유 1", "잔잔해서 보다가 늘어질 것 같아요 1"]);
  assert.deepEqual([count(fake, OPENAI), count(fake, GATEWAY), count(fake, RPC), count(fake, "https://db.test/rest/v1/movies?")], [2, 1, 1, 1]);
  // 감정 문장과 경험 문장을 임베딩 호출 한 번에 묶어 보낸다
  assert.deepEqual(fake.calls.find((c) => c.url === GATEWAY).body.input, ["점심마다 외롭다.", "새 직장에 아는 사람이 없어 혼자 지낸다."]);
});

test("임베딩이 막히면(분당 한도 429) 임시 로직으로 넘어가고 고르기 AI는 부르지 않는다", async () => {
  fake = world({ embedReply: () => new Response("rate", { status: 429 }) });
  assert.deepEqual(await run(), { kind: "fallback", reason: "embed:http 429" });
  assert.equal(count(fake, OPENAI), 1);
});

test("DB 검색이나 프로필 읽기가 실패하면 임시 로직으로 넘어간다", async () => {
  fake = world({ rpcReply: () => new Response("x", { status: 500 }) });
  assert.deepEqual(await run(), { kind: "fallback", reason: "search" });
  fake.restore();
  fake = world({ profilesReply: () => new Response("x", { status: 500 }) });
  assert.deepEqual(await run(), { kind: "fallback", reason: "profiles" });
});

test("내 OTT에서 방향에 맞는 영화가 12편보다 적으면 임시 로직으로 넘어간다", async () => {
  // 티빙에 있는 20편 중 9편의 방향 점수를 낮춘다 → 방향에 맞는 영화 11편
  fake = world({ movies: movies((i) => (i < 9 ? { direction_scores: { stay: 0.4 } } : {})) });
  assert.deepEqual(await run(req({ my_ott: ["tving"] })), { kind: "fallback", reason: "pool:11" });
  fake.restore();
  fake = world({ movies: movies((i) => (i < 8 ? { direction_scores: { stay: 0.4 } } : {})) });
  const r = await run(req({ my_ott: ["tving"] }));
  assert.equal(r.kind, "ok");
  assert.ok(r.candidates.every((c) => c.id <= 20)); // 티빙에 있는 영화만
});

test("쿠팡플레이만 고르면 OTT로 거르지 않고 추천한다(쿠팡은 데이터가 없다)", async () => {
  fake = world();
  assert.equal((await run(req({ my_ott: ["coupang"] }))).kind, "ok");
});

test("검색 단계가 정해진 시간을 넘기면 임시 로직으로 넘어간다", async () => {
  fake = world({ rpcReply: () => new Promise((res) => setTimeout(() => res(Response.json(movies())), 120)) });
  const r = await run(req(), { searchBudgetMs: 60 });
  assert.equal(r.kind, "fallback");
  assert.equal(count(fake, OPENAI), 1); // 고르기 AI까지 가지 않는다
});

test("검색 단계에서 실패했어도 임시 로직을 돌릴 시간이 모자라면 넘기지 않고 시간 초과로 끝낸다", async () => {
  // 11/29: 6.5초에 임시 로직으로 넘겼다가(혼자 약 8초) 남은 시간이 모자라 대부분 시간 초과가 났다. 넘겨 봐야 실패하니 바로 끝낸다
  fake = world({ rpcReply: () => new Promise((res) => setTimeout(() => res(Response.json(movies())), 120)) });
  const now = Date.now();
  assert.deepEqual(await ragCandidates(req(), ASK, now, now + 5000, { searchBudgetMs: 60 }), { kind: "error", error: "timeout" });
});

test("고르기 AI가 실패하면 임시 로직으로 넘어가지 않고 오류로 끝난다(넘어갈 시간이 없다)", async () => {
  fake = world({ pick: "JSON이 아닌 답" });
  assert.deepEqual(await run(), { kind: "error", error: "ai_invalid" });
  fake.restore();
  fake = world({ pickReply: () => new Response("billing", { status: 402 }) });
  assert.deepEqual(await run(), { kind: "error", error: "budget_exhausted" });
  fake.restore();
  fake = world({ pickReply: (init) => new Promise((_, rej) => setTimeout(() => rej(init.signal.reason), 150)) });
  const now = Date.now();
  // 전체 마감이 가까워 고르기 AI에 줄 시간이 짧은 경우
  assert.deepEqual(await ragCandidates(req(), ASK, now, now + 3100, { searchBudgetMs: 3000 }), { kind: "error", error: "timeout" });
});

test("나누기에서 충전금 소진이 나면 budget_exhausted 오류", async () => {
  fake = world({ splitReply: () => new Response("billing", { status: 402 }) });
  assert.deepEqual(await run(), { kind: "error", error: "budget_exhausted" });
});

test("나누기가 실패해도 추천은 계속하고, 고르기 AI에게는 사용자 문장 원문을 주지 않는다", async () => {
  fake = world({ splitReply: () => chat("JSON이 아닌 답") });
  const r = await run();
  assert.equal(r.kind, "ok");
  assert.deepEqual(fake.calls.find((c) => c.url === GATEWAY).body.input, [TEXT, TEXT]); // 검색에는 원문을 쓴다(나누지 못했으므로)
  const pickCall = fake.calls.filter((c) => c.url === OPENAI)[1];
  assert.equal(JSON.stringify(pickCall.body).includes(TEXT), false);
});

test("조심할 상황(사별): 필요한 것 문장으로 찾고, 경험 문장은 기록용으로만 보내며, 사별 영화는 후보에서 빠진다", async () => {
  fake = world({
    split: { feel: "엄마를 잃어 슬프다.", situation: "어머니가 돌아가셨다.", care: [2] },
    movies: movies((i) => (i < 5 ? { theme_levels: { 사별: "central" } } : {})),
  });
  const r = await run(req({ text: "지난달에 엄마가 돌아가셨어", emotion: "sad", direction: "stay" }));
  assert.equal(r.kind, "ok");
  assert.ok(r.candidates.every((c) => c.id > 5));
  const rpc = fake.calls.find((c) => c.url === RPC).body;
  assert.equal(rpc.q_situation, `[${SEED_VECS[1].join(",")}]`); // "가까운 사람의 죽음"의 필요한 것 문장
  assert.equal(rpc.q_feel, `[${vec(0).join(",")}]`); // 첫 번째 문장(감정)
  assert.equal(rpc.q_near, `[${vec(1).join(",")}]`); // 두 번째 문장(경험)은 점수가 아니라 기록용 자리로
  assert.equal(fake.calls.find((c) => c.url === GATEWAY).body.input.length, 2);
});

test("싫어요한 영화와 최근 추천받은 영화는 후보에 없고, 후보가 됐을 영화 중 싫어요라 뺀 수를 알려 준다", async () => {
  fake = world();
  const r = await run(req({ disliked: [{ id: 1, title: "영화1" }, { id: 2, title: "영화2" }, { id: 40, title: "영화40" }, { id: 999, title: "표에 없는 영화" }], seen: [{ id: 3, title: "영화3" }] }));
  assert.equal(r.kind, "ok");
  // 1·2번은 점수 위쪽이라 후보가 됐을 영화다. 40번은 표에 있지만 점수가 낮아 어차피 후보가 아니었으므로 세지 않는다
  assert.equal(r.excludedCount, 2);
  assert.ok(r.candidates.every((c) => c.id !== 40));
  assert.ok(r.candidates.every((c) => c.id > 3));
});

test("추적 기록: 요청마다 파일 하나, 사용자 문장 원문은 없고 유사도 기록은 있다", async () => {
  process.env.RECOMMEND_TRACE_DIR = traceDir;
  fake = world();
  await run();
  const names = fs.readdirSync(traceDir);
  assert.equal(names.length, 1);
  const raw = fs.readFileSync(path.join(traceDir, names[0]), "utf8");
  assert.equal(raw.includes(TEXT), false);
  const t = JSON.parse(raw);
  assert.equal(t.result, "ok");
  assert.equal(t.split.feel, "점심마다 외롭다.");
  assert.ok(Math.abs(t.feel_sim_max - 0.8) < 1e-9);
  assert.ok(Math.abs(t.near_situation_max - 0.6) < 1e-9);
  assert.equal(t.top.length, 10);
  assert.ok(t.top[0].after_feel.startsWith("여운"));
  assert.ok(t.picked.length === 5 && typeof t.ms.total === "number");
});

test("추적 기록: 나누기가 실패하면 문장 대신 '나누기 실패'만 남기고, 임시 로직으로 넘어간 이유도 남긴다", async () => {
  process.env.RECOMMEND_TRACE_DIR = traceDir;
  fake = world({ splitReply: () => chat("JSON이 아닌 답"), rpcReply: () => new Response("x", { status: 500 }) });
  await run();
  const raw = fs.readFileSync(path.join(traceDir, fs.readdirSync(traceDir)[0]), "utf8");
  assert.equal(raw.includes(TEXT), false);
  const t = JSON.parse(raw);
  assert.deepEqual([t.split, t.result, t.reason], ["나누기 실패", "fallback", "search"]);
});

test("추적 기록: 배포 환경에서는 남기지 않는다", async () => {
  process.env.RECOMMEND_TRACE_DIR = traceDir;
  process.env.VERCEL = "1";
  fake = world();
  await run();
  assert.deepEqual(fs.readdirSync(traceDir), []);
});

test("시연 스위치: RECOMMEND_DEMO_NOTES_ONLY=1이면 한줄평이 있는 영화만 후보로 쓰고, 후보가 적어도 임시 로직으로 넘기지 않는다", async () => {
  // 시연 때 결과 화면에 한줄평이 꼭 보이게 하려는 스위치(11/29 동훈). 임시 로직은 한줄평이 없는 영화를 고를 수 있어 넘기지 않는다
  process.env.RECOMMEND_DEMO_NOTES_ONLY = "1";
  const noteIds = [5, 10, 15, 20, 25, 30, 35, 40];
  for (const my_ott of [[], ["netflix"]]) {
    fake = world({ noteIds });
    const r = await run(req({ my_ott }));
    assert.equal(r.kind, "ok", JSON.stringify(my_ott));
    assert.ok(r.candidates.every((c) => noteIds.includes(c.id)), JSON.stringify(r.candidates.map((c) => c.id)));
    fake.restore();
  }
  // 한줄평 있는 영화가 하나도 안 남으면 그때는 임시 로직으로
  fake = world({ noteIds: [] });
  assert.equal((await run()).kind, "fallback");
});

test("시연 스위치를 켜지 않으면 한줄평 목록을 묻지 않는다", async () => {
  fake = world();
  await run();
  assert.equal(fake.calls.filter((c) => c.url.includes("audience_notes")).length, 0);
});

test("고른 방향 점수가 기준보다 낮은 영화는 감정·상황이 아무리 닮아도 후보에서 뺀다", async () => {
  // 11/29 가린 비교: "쉬기" 점수 0인 〈빈집〉이 유사도만으로 위쪽 30편에 들어 추천됐다. 가장 닮은 10편의 방향 점수를 0으로 둔다
  fake = world({ movies: movies((i) => (i < 10 ? { direction_scores: { stay: 0 } } : {})) });
  const r = await run();
  assert.equal(r.kind, "ok");
  assert.ok(r.candidates.every((c) => c.id > 10), JSON.stringify(r.candidates.map((c) => c.id)));
});
