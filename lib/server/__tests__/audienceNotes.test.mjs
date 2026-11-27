// 가짜 응답의 관객 반응(audience_notes) 확인. 화면이 "3줄 있음"과 "칸 숨김"을 둘 다 볼 수 있어야 해요 (민주 요청 11/27).
// 실행: API 키 없이 서버를 켠 뒤(가짜 응답 모드) `node --test lib/server/__tests__/audienceNotes.test.mjs`
//       (주소를 바꾸려면 BASE_URL, 기본 http://localhost:3000)
import { test } from 'node:test';
import assert from 'node:assert/strict';

const BASE = process.env.BASE_URL ?? 'http://localhost:3000';

let ipSeq = 0;
async function recommend(text) {
  const res = await fetch(`${BASE}/api/recommend`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-forwarded-for': `10.9.0.${++ipSeq}` },
    body: JSON.stringify({ text, emotion: 'tired', direction: 'rest', my_ott: [] }),
  });
  return res.json();
}

test('보통 문장: 관객 반응 3줄, 한 줄 40자 안', async () => {
  const json = await recommend('오늘 너무 지쳤어');
  assert.equal(json.ok, true, `오류 응답: ${json.error}`);
  const notes = json.movie.audience_notes;
  assert.ok(Array.isArray(notes), 'audience_notes 없음');
  assert.equal(notes.length, 3);
  for (const n of notes) assert.ok(n.length > 0 && n.length <= 40, `40자 넘음: ${n}`);
});

test('"테스트:no_notes": 관객 반응 칸 없음 (화면이 칸 숨김)', async () => {
  const json = await recommend('테스트:no_notes');
  assert.equal(json.ok, true);
  assert.equal(json.movie.audience_notes, undefined);
});
