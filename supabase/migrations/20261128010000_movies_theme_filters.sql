-- 영화 표에 "피할 소재를 코드로 거르기 위한 칸" 3개를 더한다.
-- 왜: 마음이 힘든 사람에게 그 일을 다시 떠올리게 하는 영화(따돌림·성폭력·학대 등)를 권하지 않으려면
--     추천 LLM의 지시문에 "빼라"고 적는 것보다, LLM이 보기 전에 코드가 미리 빼는 편이 안전하다.
--     프로필을 만들 때 같이 붙인 sensitive_themes 태그만으로는 빠진 영화가 있어(예: '소원'에 성폭력 태그 없음, 11/28 확인)
--     근거를 세 가지로 겹쳐 하나라도 걸리면 빼도록 한다.
--
-- theme_levels  : 소재별로 "중심(central) / 잠깐 나옴(brief)"을 따로 물어 붙인 태그. 없는 소재는 키를 넣지 않는다.
--                 예: {"따돌림": "central", "죽음": "brief"}.  값이 null이면 아직 안 붙인 영화다.
-- kmdb_keywords : KMDb 키워드(한국어). AI 입력에도 쓸 수 있다.
-- tmdb_keywords : TMDB 키워드(영어 소문자). 코드로 거르는 데만 쓴다. AI 입력 금지(TMDB 약관, overview와 같은 규칙).

alter table public.movies
  add column theme_levels  jsonb,
  add column kmdb_keywords text[] not null default '{}',
  add column tmdb_keywords text[] not null default '{}';
