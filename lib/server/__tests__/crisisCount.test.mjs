// 위기 안내를 보여 준 횟수를 Supabase에 날짜별로 세는지 확인하는 테스트 (PRD: 사용자 정보 없이 날짜별 횟수만).
// 실제 DB 대신 가짜 fetch로 "무엇을 보냈는지"만 본다.
// 실행: `node --test lib/server/__tests__/crisisCount.test.mjs` (서버 켤 필요 없음)
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { register } from 'node:module';

// "server-only"는 Next 밖에서 불러오면 일부러 오류를 낸다. 이 테스트에서만 빈 모듈로 바꿔 끼운다.
register('data:text/javascript,export async function resolve(s,c,n){return s==="server-only"?{url:"data:text/javascript,",shortCircuit:true}:n(s,c)}');
const { countCrisisShown, crisisBucket } = await import('../crisisCount.ts');

let calls;
beforeEach(() => {
  calls = [];
  globalThis.fetch = async (url, init) => {
    calls.push({ url, init });
    return new Response('[1]', { status: 200 });
  };
  process.env.SUPABASE_URL = 'https://example.supabase.co';
  process.env.SUPABASE_SERVICE_ROLE_KEY = 'test-service-key';
});

test('칸 이름은 한국 날짜 기준 crisis:d:YYYY-MM-DD', () => {
  // UTC 11/26 15:30 = 한국 11/27 00:30
  assert.equal(crisisBucket(new Date('2026-11-26T15:30:00Z')), 'crisis:d:2026-11-27');
  assert.equal(crisisBucket(new Date('2026-11-26T14:59:00Z')), 'crisis:d:2026-11-26');
});

test('increment_counters에 위기 칸 하나만, 만료 없이(null) 보낸다. 문장·IP는 보내지 않는다', async () => {
  await countCrisisShown(new Date('2026-11-27T03:00:00Z'));
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, 'https://example.supabase.co/rest/v1/rpc/increment_counters');
  assert.equal(calls[0].init.method, 'POST');
  assert.equal(calls[0].init.headers.apikey, 'test-service-key');
  assert.equal(calls[0].init.headers.authorization, undefined); // 새 비밀 키는 Authorization에 넣으면 거절됨
  assert.deepEqual(JSON.parse(calls[0].init.body), { p_buckets: ['crisis:d:2026-11-27'], p_expires_at: [null] });
});

test('SUPABASE_URL 끝에 "/"가 있어도 주소가 맞다', async () => {
  process.env.SUPABASE_URL = 'https://example.supabase.co/';
  await countCrisisShown();
  assert.equal(calls[0].url, 'https://example.supabase.co/rest/v1/rpc/increment_counters');
});

test('Supabase 키가 없으면 아무것도 보내지 않는다 (로컬·자동 테스트)', async () => {
  delete process.env.SUPABASE_SERVICE_ROLE_KEY;
  await countCrisisShown();
  assert.equal(calls.length, 0);
});

test('DB 오류·연결 실패여도 오류를 던지지 않는다 (위기 안내는 그대로 나가야 함)', async () => {
  globalThis.fetch = async () => new Response('err', { status: 500 });
  await assert.doesNotReject(countCrisisShown());
  globalThis.fetch = async () => { throw new Error('network'); };
  await assert.doesNotReject(countCrisisShown());
});
