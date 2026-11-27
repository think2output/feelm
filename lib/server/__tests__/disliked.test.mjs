// 싫어요 목록(disliked)으로 보낸 영화가 가짜 응답의 고민했던 후보(rejects)에서 빠지고, 뺀 수가 excluded_count로 오는지 확인.
// 화면이 키 없이도 "싫어요 → 다음 추천에서 빠짐"과 GA excluded_count를 확인할 수 있게 하려고 (민주 요청 1, 11/27).
// 실행: API 키 없이 서버를 켠 뒤(가짜 응답 모드) `node --test lib/server/__tests__/disliked.test.mjs`
//       (주소를 바꾸려면 BASE_URL, 기본 http://localhost:3000)
import { test } from 'node:test';
import assert from 'node:assert/strict';

const BASE = process.env.BASE_URL ?? 'http://localhost:3000';

let ipSeq = 0;
async function recommend(extra) {
  const res = await fetch(`${BASE}/api/recommend`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-forwarded-for': `10.9.0.${++ipSeq}` },
    body: JSON.stringify({ text: '지쳤어', my_ott: ['netflix'], emotion: 'tired', direction: 'rest', ...extra }),
  });
  return res.json();
}

test('싫어요 목록이 없으면 뺀 수는 0', async () => {
  const json = await recommend({});
  assert.equal(json.meta.excluded_count, 0);
  assert.equal(json.rejects.length, 3);
});

test('싫어요한 영화는 고민했던 후보에서 빠지고 뺀 수가 온다', async () => {
  const json = await recommend({ disliked: [{ id: 567646, title: '극한직업' }] });
  assert.ok(!json.rejects.some((r) => r.id === 567646), '싫어요한 영화가 후보에 남아 있음');
  assert.equal(json.rejects.length, 2);
  assert.equal(json.meta.excluded_count, 1);
});
