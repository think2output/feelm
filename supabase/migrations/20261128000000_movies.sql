-- 영화 프로필 표 (추천 RAG용)
-- 설계 근거: 영화마다 "상황(어떤 경험인가)·인물 감정·본 뒤 감정" 3가지 글과 각각의 벡터(숫자 512개)를 저장해 두고,
--           나중에 사용자 문장과 비교해 어울리는 영화를 찾는 데 쓴다.
--
-- 저작권·약관:
--   - TMDB에서 온 칸(overview, 평점, 포스터 등)은 화면 표시 전용이다. AI 입력과 프로필 생성에 쓰지 않는다(TMDB 약관).
--   - AI 입력용 줄거리는 plot_ai(KMDb 또는 위키백과)만 쓴다. 출처는 plot_source로 남긴다.
--   - YouTube 댓글 원문은 저장하지 않는다. 요약 문장(audience_notes)과 개수만 저장한다.
-- 보안: 기존 표들과 같이 RLS(행 단위 접근 제한)를 켜고 허용 규칙을 만들지 않는다.
--       브라우저용 키(anon)로는 읽기·쓰기가 전부 막히고, 서버의 service role 키만 접근한다.
-- 벡터 색인은 만들지 않는다: 영화는 500편 안팎이라 전체 비교가 충분히 빠르다.
--       (감정 표에서 HNSW 색인이 거르기와 같이 쓰일 때 문제가 있어 지운 적이 있다: 20261127030000_drop_global_embedding_index.sql)
--       검색 함수와 색인은 추천 단계에서 필요할 때 만든다.

-- 벡터 저장·검색 기능(pgvector). Supabase 관례대로 extensions 스키마에 둔다.
create extension if not exists vector with schema extensions;

-- 한 줄 = 영화 한 편. tmdb_id를 키로 써서 같은 영화를 다시 올려도 중복되지 않게(upsert) 한다.
create table public.movies (
  tmdb_id            bigint primary key,

  -- TMDB 값: 화면 표시와 코드 거르기(OTT·상영시간·성인물) 전용
  title              text not null,
  original_title     text,
  year               int,
  runtime            int,
  genres             text[],
  vote_average       real,
  vote_count         int,
  poster_path        text,
  overview           text,                                -- TMDB 줄거리: 표시 전용, AI 입력 금지
  adult              boolean not null default false,
  kr_cert            text,                                -- 한국 등급 (예: "15", "19")
  tmdb_fetched_at    date not null,

  -- 볼 수 있는 OTT 캐시. 우리 OTT id: netflix · tving · coupang · disney · wavve · watcha
  ott_cache          text[] not null default '{}',
  ott_checked_at     timestamptz,

  -- AI 입력용 줄거리와 출처
  plot_ai            text,
  plot_source        text not null check (plot_source in ('kmdb', 'wiki', 'none')),
  kmdb_docid         text,
  plot_source_url    text,

  -- 영화 프로필 3가지 (글 + 벡터). 벡터는 같은 차원(512)이어야 사용자 문장과 비교할 수 있다.
  situation          text not null,                       -- 어떤 상황·경험을 다루는가
  character_feel     text not null,                       -- 등장인물이 느끼는 감정
  after_feel         text not null,                       -- 보고 난 뒤 관객이 느끼는 감정
  direction_scores   jsonb not null,                      -- 방향(위로·몰입 등)별 점수
  sensitive_themes   text[] not null default '{}',

  -- 관객 반응(YouTube 댓글 요약). 원문은 저장하지 않는다.
  audience_notes     text[] not null default '{}',
  review_count       int not null default 0,
  trailer_count      int not null default 0,
  has_evidence       boolean not null default false,      -- 요약의 근거가 되는 댓글이 있었는가
  profile_quality    text not null default 'ok' check (profile_quality in ('ok', 'thin')),
  profile_model      text not null,
  profile_updated_at timestamptz not null default now(),

  situation_vec      extensions.vector(512) not null,
  character_feel_vec extensions.vector(512) not null,
  after_feel_vec     extensions.vector(512) not null,

  -- 화면 칸이 3줄까지라 요약은 최대 3개. 근거 댓글이 없는데 요약이 있으면 지어낸 것이므로 저장 자체를 막는다.
  check (cardinality(audience_notes) <= 3),
  check (has_evidence or cardinality(audience_notes) = 0)
);

alter table public.movies enable row level security;

-- 서버(service role)의 표 권한을 명시한다. Data API 자동 공개 옵션을 꺼도 서버는 동작해야 한다.
-- 적재 스크립트가 upsert로 올리므로 select·insert·update가 필요하고, 다시 만들 때를 위해 delete도 준다.
grant select, insert, update, delete on public.movies to service_role;
