// 고르는 과정 연출의 "뺀 이유"가 실제로 빠진 이유와 맞는지 확인하는 테스트.
// AI는 OTT를 확인하기 전에 이유를 미리 써 둔다. 그래서 내 OTT에 없어서 빠진 후보에 "오늘 기분엔 무거워요" 같은 이유가 붙을 수 있었다.
// 실행: `node --test lib/server/__tests__/rejectReason.test.mjs` (서버 켤 필요 없음)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { register } from 'node:module';

// "server-only"는 Next 밖에서 불러오면 일부러 오류를 낸다. 이 테스트에서만 빈 모듈로 바꿔 끼운다.
register('data:text/javascript,export async function resolve(s,c,n){return s==="server-only"?{url:"data:text/javascript,",shortCircuit:true}:n(s,c)}');
const { rejectReason, NOT_ON_MY_OTT } = await import('../rejectReason.ts');

const AI = '오늘 기분엔 조금 무거워요';

test('고른 OTT에 없는 후보는 "고른 OTT에 없음" 이유로 바꾼다', () => {
  assert.equal(rejectReason(AI, [{ id: 'wavve' }], ['netflix']), NOT_ON_MY_OTT);
});

test('어느 OTT에도 없는 후보도 고른 OTT에 없는 것이다', () => {
  assert.equal(rejectReason(AI, [], ['netflix']), NOT_ON_MY_OTT);
});

test('고른 OTT에 있는 후보는 AI가 쓴 이유 그대로', () => {
  assert.equal(rejectReason(AI, [{ id: 'netflix' }, { id: 'wavve' }], ['netflix']), AI);
});

test('"상관없어요"(OTT를 안 고름)면 AI가 쓴 이유 그대로', () => {
  assert.equal(rejectReason(AI, [{ id: 'wavve' }], []), AI);
});

// 고른 OTT에 맞는 후보가 하나도 없어 다른 OTT로 넓혀 추천한 경우(추천작도 고른 OTT에 없음).
// 이때 후보만 "고른 OTT에는 없어요"라고 하면 결과 화면에서 "추천작도 없잖아?"로 앞뒤가 안 맞는다(민주 요청 2, 11/27).
test('추천작도 고른 OTT에 없으면(넓힌 경우) AI가 쓴 이유 그대로', () => {
  assert.equal(rejectReason(AI, [{ id: 'wavve' }], ['netflix'], false), AI);
});

// 고민했던 후보는 고른 OTT에 있는 후보를 먼저 채우고, 모자라면 없는 후보로 채운다(설계 문서 "추천 흐름" 4번).
// AI 순위대로 그냥 자르면 "고른 OTT에는 없어요"가 4편 중 1~3편씩 나왔다(11/27 실측).
const { myOttFirst } = await import('../rejectReason.ts');

test('고른 OTT에 있는 후보가 앞으로, 각 묶음 안에서는 AI 순위 그대로', () => {
  const list = [{ n: 'a', mine: false }, { n: 'b', mine: true }, { n: 'c', mine: false }, { n: 'd', mine: true }];
  assert.deepEqual(myOttFirst(list, (x) => x.mine).map((x) => x.n), ['b', 'd', 'a', 'c']);
});
