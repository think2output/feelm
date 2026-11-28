// 추천 근거 기록(추적 기록)이 로컬에서만 남고 배포 환경에서는 절대 남지 않는지 확인하는 테스트.
// 실행: node --import ./lib/server/__tests__/register.mjs --test lib/server/__tests__/trace.test.mjs
import { test, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { traceEnabled, writeTrace } from "../trace.ts";

let dir;
const saved = {};
beforeEach(() => {
  dir = fs.mkdtempSync(path.join(os.tmpdir(), "feelm-trace-"));
  for (const k of ["RECOMMEND_TRACE_DIR", "VERCEL"]) { saved[k] = process.env[k]; delete process.env[k]; }
});
afterEach(() => {
  fs.rmSync(dir, { recursive: true, force: true });
  for (const k of Object.keys(saved)) { if (saved[k] === undefined) delete process.env[k]; else process.env[k] = saved[k]; }
});
const files = (d = dir) => (fs.existsSync(d) ? fs.readdirSync(d) : []);

test("폴더를 정해 주지 않으면 아무것도 쓰지 않는다(기본은 꺼짐)", async () => {
  assert.equal(traceEnabled(), false);
  await writeTrace({ a: 1 });
  assert.deepEqual(files(), []);
});

test("폴더를 정해 주면 요청 한 건이 JSON 파일 하나로 남는다", async () => {
  process.env.RECOMMEND_TRACE_DIR = dir;
  assert.equal(traceEnabled(), true);
  await writeTrace({ emotion: "sad", top: [{ title: "리틀 포레스트", score: 0.99 }] });
  await writeTrace({ emotion: "happy" });
  const names = files();
  assert.equal(names.length, 2); // 파일 이름이 겹쳐 덮어쓰지 않는다
  assert.ok(names.every((n) => n.endsWith(".json")));
  const all = names.map((n) => JSON.parse(fs.readFileSync(path.join(dir, n), "utf8")));
  assert.ok(all.some((t) => t.emotion === "sad" && t.top[0].title === "리틀 포레스트"));
});

test("배포 환경(Vercel)에서는 폴더를 정해 줘도 쓰지 않는다", async () => {
  process.env.RECOMMEND_TRACE_DIR = dir;
  process.env.VERCEL = "1";
  assert.equal(traceEnabled(), false);
  await writeTrace({ a: 1 });
  assert.deepEqual(files(), []);
});

test("없는 폴더면 만들어서 쓴다", async () => {
  const sub = path.join(dir, "새 폴더", "trace");
  process.env.RECOMMEND_TRACE_DIR = sub;
  await writeTrace({ a: 1 });
  assert.equal(files(sub).length, 1);
});

test("쓸 수 없는 경로여도 오류를 내지 않는다(기록 때문에 추천이 멈추면 안 된다)", async () => {
  const blocker = path.join(dir, "파일");
  fs.writeFileSync(blocker, "x");
  process.env.RECOMMEND_TRACE_DIR = path.join(blocker, "안쪽"); // 파일 아래에는 폴더를 만들 수 없다
  await writeTrace({ a: 1 });
});
