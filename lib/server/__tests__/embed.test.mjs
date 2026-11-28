import { test, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import { installFakeFetch } from "./fakeFetch.mjs";
import { embedText, EmbedError, EMBED_DIM, EMBED_MODEL } from "../embed.ts";

const GATEWAY = "https://ai-gateway.vercel.sh/v1/embeddings";
const vec512 = (head) => [...head, ...Array(512 - head.length).fill(0)];
const okReply = (embedding) => () => Response.json({ data: [{ embedding }] });

let fake;
let savedKey;
beforeEach(() => {
  savedKey = process.env.AI_GATEWAY_API_KEY;
  process.env.AI_GATEWAY_API_KEY = "test-key";
});
afterEach(() => {
  fake?.restore();
  fake = undefined;
  if (savedKey === undefined) delete process.env.AI_GATEWAY_API_KEY;
  else process.env.AI_GATEWAY_API_KEY = savedKey;
});

test("보내는 요청 모양: 모델·문장·512차원, Bearer 키", async () => {
  let headers;
  fake = installFakeFetch([
    {
      match: (u) => u === GATEWAY,
      reply: (_u, init) => {
        headers = new Headers(init.headers);
        return okReply(vec512([1]))();
      },
    },
  ]);
  await embedText("문장", 700);
  assert.equal(EMBED_MODEL, "google/gemini-embedding-001");
  assert.equal(EMBED_DIM, 512);
  assert.deepEqual(fake.calls[0].body, { model: "google/gemini-embedding-001", input: ["문장"], dimensions: 512 });
  assert.equal(headers.get("authorization"), "Bearer test-key");
});

test("정규화: [3,4,0,…] → [0.6,0.8,0,…]", async () => {
  fake = installFakeFetch([{ match: (u) => u === GATEWAY, reply: okReply(vec512([3, 4])) }]);
  const v = await embedText("문장", 700);
  assert.equal(v.length, 512);
  assert.ok(Math.abs(v[0] - 0.6) < 1e-9);
  assert.ok(Math.abs(v[1] - 0.8) < 1e-9);
  assert.equal(v[2], 0);
});

for (const status of [429, 500]) {
  test(`오류: ${status} 응답 → EmbedError`, async () => {
    fake = installFakeFetch([{ match: (u) => u === GATEWAY, reply: () => new Response("err", { status }) }]);
    await assert.rejects(embedText("문장", 700), EmbedError);
  });
}

test("오류: 길이가 512가 아니면 EmbedError", async () => {
  fake = installFakeFetch([{ match: (u) => u === GATEWAY, reply: okReply([3, 4]) }]);
  await assert.rejects(embedText("문장", 700), EmbedError);
});

test("오류: 시간 초과 → EmbedError", async () => {
  fake = installFakeFetch([
    {
      match: (u) => u === GATEWAY,
      // 진짜 fetch처럼 signal이 끊기면 그 이유(TimeoutError)로 실패한다.
      // AbortSignal.timeout 타이머는 Node를 붙잡지 않아서, 테스트가 먼저 끝나 버리지 않게 따로 타이머를 걸어 둔다
      reply: (_u, init) =>
        new Promise((_res, rej) => {
          const keepAlive = setTimeout(() => {}, 1000);
          init.signal.addEventListener("abort", () => {
            clearTimeout(keepAlive);
            rej(init.signal.reason);
          });
        }),
    },
  ]);
  await assert.rejects(embedText("문장", 20), EmbedError);
});
