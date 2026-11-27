// 추천된 영화의 관객 반응(audience_notes)을 Supabase movies 표에서 읽어 오는지 확인하는 테스트 (PRD 1.10.6).
// 실제 DB 대신 가짜 fetch로 "무엇을 물어봤는지"와 "받은 값을 어떻게 다듬는지"만 본다.
// 어떤 실패에도 추천은 그대로 나가야 하므로, 실패하면 칸 없음(undefined)이어야 한다.
// 실행: `node --test lib/server/__tests__/audienceLookup.test.mjs` (서버 켤 필요 없음)
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { register } from 'node:module';

// "server-only"는 Next 밖에서 불러오면 일부러 오류를 낸다. 이 테스트에서만 빈 모듈로 바꿔 끼운다.
register('data:text/javascript,export async function resolve(s,c,n){return s==="server-only"?{url:"data:text/javascript,",shortCircuit:true}:n(s,c)}');
const { getAudienceNotes } = await import('../audienceNotes.ts');

let calls;
// 가짜 DB 응답을 정한다: 함수면 그 결과를, 값이면 그 JSON을 200으로 돌려준다
function reply(r) {
  globalThis.fetch = async (url, init) => {
    calls.push({ url: String(url), init });
    return typeof r === 'function' ? r() : new Response(JSON.stringify(r), { status: 200 });
  };
}

beforeEach(() => {
  calls = [];
  process.env.SUPABASE_URL = 'https://example.supabase.co/';
  process.env.SUPABASE_SERVICE_ROLE_KEY = 'test-service-key';
  reply([]);
});

test('요약이 있는 영화: 그 줄들을 돌려주고, 영화 ID로 audience_notes만 묻는다', async () => {
  reply([{ audience_notes: ['끝나고 여운이 남는다는 반응이 많아요', '음악이 좋았다는 이야기가 많아요'] }]);
  const notes = await getAudienceNotes(496243);
  assert.deepEqual(notes, ['끝나고 여운이 남는다는 반응이 많아요', '음악이 좋았다는 이야기가 많아요']);
  assert.equal(calls.length, 1);
  const u = new URL(calls[0].url);
  assert.equal(u.origin + u.pathname, 'https://example.supabase.co/rest/v1/movies');
  assert.equal(u.searchParams.get('tmdb_id'), 'eq.496243');
  assert.equal(u.searchParams.get('select'), 'audience_notes');
  assert.equal(calls[0].init.headers.apikey, 'test-service-key');
  assert.ok(!('authorization' in calls[0].init.headers), '새 비밀 키는 Authorization에 넣으면 거절된다');
});

test('표에 없는 영화(목록 밖)·요약이 빈 영화: 칸 없음', async () => {
  reply([]);
  assert.equal(await getAudienceNotes(1), undefined);
  reply([{ audience_notes: [] }]);
  assert.equal(await getAudienceNotes(2), undefined);
});

test('DB 키가 없으면(로컬·자동 테스트) 묻지 않고 칸 없음', async () => {
  delete process.env.SUPABASE_URL;
  assert.equal(await getAudienceNotes(3), undefined);
  assert.equal(calls.length, 0);
});

test('DB 오류·연결 실패·이상한 응답: 오류를 던지지 않고 칸 없음', async () => {
  reply(() => new Response('{"message":"boom"}', { status: 500 }));
  assert.equal(await getAudienceNotes(4), undefined);
  reply(() => { throw new TypeError('fetch failed'); });
  assert.equal(await getAudienceNotes(5), undefined);
  reply(() => new Response('not json', { status: 200 }));
  assert.equal(await getAudienceNotes(6), undefined);
  reply({ audience_notes: 'x' });
  assert.equal(await getAudienceNotes(7), undefined);
});

test('화면 약속을 서버가 지킨다: 40자 넘는 줄·빈 줄·글이 아닌 값은 빼고, 많아야 3줄', async () => {
  const long = '가'.repeat(41);
  reply([{ audience_notes: ['  첫 줄  ', long, '', 7, '둘째 줄', '셋째 줄', '넷째 줄'] }]);
  assert.deepEqual(await getAudienceNotes(8), ['첫 줄', '둘째 줄', '셋째 줄']);
  reply([{ audience_notes: [long] }]);
  assert.equal(await getAudienceNotes(9), undefined, '다 빠지면 칸 없음');
});

test('응답이 늦으면 기다리지 않는다(추천을 느리게 하지 않게)', async () => {
  // 요청이 끊기면(abort) 거절되는 가짜 fetch. 끊지 않으면 영원히 기다린다
  globalThis.fetch = (url, init) =>
    new Promise((_, reject) => init.signal.addEventListener('abort', () => reject(init.signal.reason)));
  const started = Date.now();
  // AbortSignal.timeout의 타이머는 프로세스를 붙잡지 않아서, 테스트가 그 전에 끝나지 않게 잠깐 붙잡아 둔다
  const hold = setTimeout(() => {}, 2000);
  assert.equal(await getAudienceNotes(10, 50), undefined);
  clearTimeout(hold);
  assert.ok(Date.now() - started < 1000, '시간 제한 안에 끝나야 함');
});
