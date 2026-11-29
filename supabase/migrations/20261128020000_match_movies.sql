-- 추천 RAG용 검색 함수: 사용자 쪽 벡터를 받아 영화마다 "얼마나 닮았는지" 숫자만 계산해 돌려준다.
--
-- 왜 숫자만 돌려주나: 어떤 영화를 빼고 점수를 어떻게 합칠지는 서버 코드(lib/server/movieFilter.ts, movieScore.ts)가 정한다.
--   비중을 바꿀 때마다 DB 함수를 고치지 않아도 되고, "왜 이 영화가 빠졌는지"를 기록으로 남기기 쉽다.
-- 왜 줄(row)이 아니라 jsonb 배열 하나로 돌려주나: Supabase Data API는 한 번에 최대 1,000줄만 준다.
--   지금 영화는 996편이라, 영화를 조금만 더 넣어도 뒤쪽 영화가 말없이 잘린다. 배열 하나(1줄)로 주면 그 제한에 걸리지 않는다.
-- 벡터 색인은 쓰지 않는다: 모든 영화의 숫자가 다 필요하고(상위 몇 편만 필요한 게 아님), 1,000편 안팎은 전체 계산이 충분히 빠르다.
--
-- 받는 값 (모두 512차원, 길이 1로 정규화한 벡터. 영화 표의 벡터와 같은 모델로 만든 것이어야 한다)
--   q_feel      사용자의 감정 문장            → 영화의 character_feel_vec(등장인물의 감정)과 비교 = feel_sim
--   q_situation 점수에 쓸 상황 문장(없으면 null) → 영화의 situation_vec(다루는 상황)과 비교 = sit_sim
--               보통은 사용자의 경험 문장이고, 조심할 상황(사별 등)이면 "필요한 것" 문장이다
--   q_direction 고른 방향의 문장             → 영화의 after_feel_vec(보고 난 뒤 감정)과 비교 = dir_sim
--   q_near      사용자의 실제 경험 문장(없으면 null) → situation_vec과 비교 = near_sim
--               "내 아픈 경험과 너무 닮은 영화인가"를 기록해 두려는 값이다
-- 유사도는 코사인 유사도(1에 가까울수록 닮음). <=>는 pgvector의 코사인 거리(1 - 유사도)다.
-- 성인물(adult)은 어떤 경우에도 추천하지 않으므로 여기서 뺀다. 나머지 거르기는 서버 코드가 한다.
--
-- 보안: 다른 함수들과 같이 search_path를 비워(다른 스키마의 가짜 표·연산자가 끼어들지 못하게) 두고,
--       호출한 쪽 권한으로 실행한다(security invoker). 서버의 service role만 실행할 수 있다.
create or replace function public.match_movies(
  q_feel      extensions.vector,
  q_situation extensions.vector,
  q_direction extensions.vector,
  q_near      extensions.vector
)
returns jsonb
language sql
stable
security invoker
set search_path = ''
as $$
  select coalesce(jsonb_agg(jsonb_build_object(
    'tmdb_id', m.tmdb_id,
    'title', m.title,
    'year', m.year,
    'vote_count', m.vote_count,
    'review_count', m.review_count,
    'ott_cache', m.ott_cache,
    'direction_scores', m.direction_scores,
    'theme_levels', m.theme_levels,
    'sensitive_themes', m.sensitive_themes,
    'tmdb_keywords', m.tmdb_keywords,
    'feel_sim', 1 - (m.character_feel_vec operator(extensions.<=>) q_feel),
    'sit_sim', case when q_situation is null then null else 1 - (m.situation_vec operator(extensions.<=>) q_situation) end,
    'dir_sim', 1 - (m.after_feel_vec operator(extensions.<=>) q_direction),
    'near_sim', case when q_near is null then null else 1 - (m.situation_vec operator(extensions.<=>) q_near) end
  )), '[]'::jsonb)
  from public.movies m
  where not m.adult;
$$;

revoke execute on function public.match_movies(extensions.vector, extensions.vector, extensions.vector, extensions.vector) from public, anon, authenticated;
grant execute on function public.match_movies(extensions.vector, extensions.vector, extensions.vector, extensions.vector) to service_role;
