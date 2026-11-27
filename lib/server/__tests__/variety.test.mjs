// 추천이 매번 같은 영화로 몰리지 않게, 확인을 통과한 후보 중 위쪽 몇 편에서 무작위로 고르는지 확인하는 테스트.
// 같은 문장을 3번 보내면 3번 모두 '패딩턴 2'가 나왔다(11/27 실측). AI 1등을 그대로 쓰지 않는다.
// 실행: `node --test lib/server/__tests__/variety.test.mjs` (서버 켤 필요 없음)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { register } from 'node:module';

// "server-only"는 Next 밖에서 불러오면 일부러 오류를 낸다. 이 테스트에서만 빈 모듈로 바꿔 끼운다.
register('data:text/javascript,export async function resolve(s,c,n){return s==="server-only"?{url:"data:text/javascript,",shortCircuit:true}:n(s,c)}');
const { pickOne, TOP_PICKS } = await import('../variety.ts');

const list = ['a', 'b', 'c', 'd', 'e'];
const all = () => true;
const none = () => false;

test('조건에 맞는 위쪽 TOP_PICKS편 안에서만 고른다', () => {
  assert.equal(pickOne(list, all, all, () => 0), 'a');
  assert.equal(pickOne(list, all, all, () => 0.999), list[TOP_PICKS - 1]);
});

test('여러 번 고르면 1등만 나오지 않는다', () => {
  const picked = new Set(Array.from({ length: 50 }, () => pickOne(list, all, all)));
  assert.ok(picked.size > 1);
});

test('조건(내 OTT)에 맞는 후보를 먼저 본다', () => {
  const mine = (x) => x === 'c' || x === 'e';
  assert.equal(pickOne(list, mine, all, () => 0), 'c');
  assert.equal(pickOne(list, mine, all, () => 0.999), 'e');
});

test('조건에 맞는 후보가 없으면 넓힌 조건으로 고른다', () => {
  assert.equal(pickOne(list, none, (x) => x === 'd', () => 0.5), 'd');
});

test('둘 다 없으면 undefined', () => {
  assert.equal(pickOne(list, none, none), undefined);
});
