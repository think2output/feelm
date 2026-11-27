// 위키데이터 요청 이름표(User-Agent)가 위키미디어 규칙을 지키는지 확인하는 테스트.
// 규칙: "<이름>/<버전> (<연락처: 주소나 이메일>)". 연락처가 없으면 "신원 불명"으로 분류돼 IP당 분당 10회로 막힌다.
// Vercel은 여러 사이트가 IP를 같이 써서 거의 항상 429가 났고, 상세 링크 대신 검색 링크로 떨어졌다(11/27 실측).
// tmdb.ts는 "server-only"를 불러와 Next 밖에서 import할 수 없어서, 소스 글자에서 이름표를 읽어 확인한다.
// 실행: `node --test lib/server/__tests__/wikidata-ua.test.mjs` (서버 켤 필요 없음)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const src = readFileSync(new URL('../tmdb.ts', import.meta.url), 'utf8');

test('위키데이터 User-Agent에 이름/버전과 연락처(주소)가 들어 있다', () => {
  const ua = src.match(/"user-agent":\s*"([^"]+)"/)?.[1];
  assert.ok(ua, 'tmdb.ts에서 user-agent를 찾지 못함');
  assert.match(ua, /^[\w.-]+\/[\w.]+ \((https?:\/\/[^\s;)]+|[^\s@]+@[^\s@)]+)[^)]*\)/);
});
