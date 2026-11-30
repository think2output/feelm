# feelm DB 설계 가이드

Supabase(PostgreSQL + pgvector)에 표를 만들고 데이터를 넣을 때 따르는 기준이다. 표를 새로 만들거나 칸을 바꾸기 전에 이 문서를 먼저 읽는다.

- 담당: 서버(동훈). `supabase/**`는 서버만 고친다.
- 표 정의의 원본은 `supabase/migrations/*.sql`이다. 이 문서와 SQL이 다르면 SQL이 맞고, 이 문서를 고친다.

---

## 1. 공통 원칙

### 1-1. 보안: 브라우저는 DB에 직접 닿지 않는다

- 모든 표는 **RLS(행 단위 접근 제한)를 켜고, 허용 규칙(policy)을 하나도 만들지 않는다.**
  그러면 브라우저용 키(anon)로는 읽기·쓰기가 전부 막히고, 서버의 service role 키만 접근한다.
- 표마다 `grant select, insert, update, delete … to service_role`을 **명시**한다.
  Supabase의 "새 표를 Data API에 자동 공개" 옵션을 꺼도 서버가 계속 동작하게 하기 위해서다.
- 함수는 `revoke execute … from public, anon, authenticated` 후 `grant execute … to service_role`.
- 함수에는 `set search_path = ''`를 넣고 표·연산자를 스키마까지 적는다(`public.movies`, `operator(extensions.<=>)`).
  다른 스키마에 같은 이름의 가짜 표·연산자가 끼어들지 못하게 하려는 것이다.
- 화면 코드는 `app/api/`를 거쳐서만 DB를 쓴다. service role 키는 서버 환경변수에만 둔다(`NEXT_PUBLIC_` 금지).
- Supabase 키는 REST 요청에서 `apikey` 헤더로만 보낸다. 새 `sb_secret_` 키는 `Authorization: Bearer`를 거부한다.

### 1-2. 개인정보: 저장하지 않는 것

| 저장하지 않음 | 대신 |
|---|---|
| 사용자가 쓴 문장 원문 | 저장하지 않는다(DB·GA 모두) |
| IP 원본 | 비밀값(`IP_HASH_SALT`)을 섞은 해시만 카운터 이름에 넣는다 |
| YouTube 댓글 원문 | AI가 쓴 요약(`audience_notes`)과 개수만 |

- 외부 데이터는 DB에 넣기 전에 **EDA(분포·이상값 살펴보기)와 개인정보 검사**를 한다. 개인정보 검사기(`prototypes/movie-bundle/pii_check.py`)는 거르기 전·후 두 번 돌려 0건을 확인한다.

### 1-3. 약관: 데이터 출처별 쓰임

| 출처 | 쓸 수 있는 곳 | 쓰면 안 되는 곳 |
|---|---|---|
| TMDB (제목·평점·포스터·줄거리·키워드·OTT·등급) | 화면 표시, 코드 거르기(OTT·상영시간·성인물·소재) | AI 입력, 프로필 생성, 임베딩 |
| KMDb (줄거리·키워드) | AI 입력 | — |
| 위키백과 (줄거리) | AI 입력. 출처 URL을 저장한다(CC BY-SA) | `audience_notes` 근거 |
| YouTube 댓글 | AI 입력(요약용) | DB에 원문 저장 |

### 1-4. 마이그레이션 작성 규칙

- 파일 이름: `YYYYMMDDHHMMSS_<무엇>.sql`. 한 파일에 한 가지 일만 넣는다.
- 파일 맨 위 주석에 **왜 필요한지(설계 근거) · 약관 · 보안 방식**을 쉬운 말로 적는다.
- pgvector는 Supabase 관례대로 `extensions` 스키마에 둔다: `create extension if not exists vector with schema extensions;`
- 원격 적용은 Supabase MCP `apply_migration`(프로젝트 `feelm`, 서울 리전)으로 한다.
- 적용 후 확인할 때 **DB에 시험 줄을 남기지 않는다.** 제약 확인은 `do $$ … raise exception … $$`처럼 한 문장 안에서 되돌린다.

---

## 2. 표 목록

| 표·함수 | 하는 일 | 쓰는 곳 |
|---|---|---|
| `request_counts` + `increment_counters()` · `delete_expired_counters()` | 요청 제한 카운터 | 안전장치 |
| `service_flags` | 서비스 상태 표시 (예산 소진 등) | 지금은 쓰지 않음(§3-2) |
| `movies` | 영화 프로필(글 3개 + 벡터 3개 + 방향 점수 + 소재) | 추천 RAG |
| `match_movies()` | 사용자 벡터와 영화 벡터의 유사도 계산 | 추천 RAG 검색 |

---

## 3. 안전장치 표

### 3-1. `request_counts` — 요청 횟수

한 줄 = 한 칸의 횟수. 칸 이름(`bucket`)은 서버 코드가 한국 시간 기준으로 만든다.

| bucket 예 | 뜻 | 상한 |
|---|---|---|
| `ip:<해시>:m:2026-11-26T14:05` | IP당 분당 횟수 | 20 |
| `ip:<해시>:d:2026-11-26` | IP당 하루 횟수 | 100 |
| `ai:d:2026-11-26` | 서비스 전체 하루 AI 호출 수 | 500 |
| `crisis:d:2026-11-26` | 위기 안내를 보여 준 하루 합계(사용자 정보 없이 횟수만) | — |

칸: `bucket text primary key`, `count integer`, `expires_at timestamptz`(지나면 지워도 됨. null이면 계속 보관).

`increment_counters(p_buckets text[], p_expires_at timestamptz[]) → integer[]`
- 여러 칸을 **한 번에** 1씩 올리고 올린 뒤 값을 돌려준다. "없으면 만들고 있으면 +1"을 한 문장(`on conflict do update`)으로 처리해, 서버 복사본 여러 개가 동시에 불러도 숫자가 꼬이지 않게 한다.
- 서버 코드가 지킬 것:
  1. `ai:d`는 IP 제한을 통과하고 **실제로 AI를 부르기 직전에만** 올린다(거절된 요청까지 세면 한 사람이 전체 상한을 써 버린다). `crisis:d`도 위기 안내를 실제로 보여 줄 때만.
  2. 여러 사람이 같이 쓰는 칸을 두 개 이상 넘길 때는 **항상 같은 순서로** 넘긴다(교착 상태 방지).

`delete_expired_counters() → integer`: 기한 지난 줄을 지우고 지운 수를 돌려준다. 무료 저장 용량을 아끼려는 것이다.

### 3-2. `service_flags` — 서비스 상태

칸: `key text primary key`, `value text`, `updated_at timestamptz`. 표는 만들어 두되, **예산 소진은 저장하지 않는다.** 결제 오류가 날 때마다 `budget_exhausted`로 응답하고, 충전하면 저절로 복구되게 한다(표시를 저장하면 누군가 지워야 복구되기 때문).

### 3-3. 기타

- Supabase의 "새 표에 RLS 자동 켜기"가 만든 `rls_auto_enable()` 함수는 API 호출 권한을 뺀다(보안 점검 경고 제거). 함수가 있을 때만 실행한다.

---

## 4. `movies` — 영화 프로필

추천 RAG가 검색하는 자료다. 영화마다 **"어떤 상황인가 · 인물은 어떤 감정인가 · 보고 나면 어떤 기분인가"** 세 가지 글과 각각의 벡터를 저장해 두고, 사용자 문장과 비교해 어울리는 영화를 찾는다.

### 4-1. 칸

키: `tmdb_id bigint primary key`. 같은 영화를 다시 올려도 중복되지 않게 upsert한다.

**TMDB 값 — 화면 표시·코드 거르기 전용, AI 입력 금지**

| 칸 | 타입 | 비고 |
|---|---|---|
| `title` | text not null | |
| `original_title` | text | |
| `year` · `runtime` | int | 상영시간 거르기 |
| `genres` | text[] | |
| `vote_average` · `vote_count` | real · int | |
| `poster_path` | text | 경로만(`/abc.jpg`). 주소 앞부분은 화면이 붙인다 |
| `overview` | text | TMDB 줄거리. **표시 전용** |
| `adult` | boolean not null default false | 성인물. 검색 함수에서 항상 뺀다 |
| `kr_cert` | text | 한국 등급. 청소년관람불가는 `"19"`("19" 배지) |
| `tmdb_fetched_at` | date not null | |
| `ott_cache` | text[] not null default '{}' | 우리 OTT id: `netflix` · `tving` · `coupang` · `disney` · `wavve` · `watcha` |
| `ott_checked_at` | timestamptz | |
| `tmdb_keywords` | text[] not null default '{}' | 영어 소문자. 코드 거르기 전용 |

**AI 입력용 줄거리와 출처**

| 칸 | 타입 | 비고 |
|---|---|---|
| `plot_ai` | text | KMDb 또는 위키 줄거리 |
| `plot_source` | text not null | `'kmdb' \| 'wiki' \| 'none'` (check) |
| `kmdb_docid` · `plot_source_url` | text | 출처 표시. 위키는 문서 URL 필수 |
| `kmdb_keywords` | text[] not null default '{}' | 한국어. AI 입력 가능 |

**프로필 (AI가 쓴 글)**

| 칸 | 타입 | 비고 |
|---|---|---|
| `situation` | text not null | 주인공이 겪는 상황 2~3문장. 사용자가 자기 일처럼 말할 법한 일상의 말로. 인물·배우 이름, 결말 금지 |
| `character_feel` | text not null | 인물이 느끼는 감정 1~2문장 |
| `after_feel` | text not null | 본 뒤 관객의 감정 1~2문장. 본 뒤 댓글이 근거, 없으면 줄거리로 추정 |
| `direction_scores` | jsonb not null | 방향 10개 각각 0~1 (§4-2) |
| `sensitive_themes` | text[] not null default '{}' | 정해진 소재 목록 안에서만 (§4-3) |
| `theme_levels` | jsonb | 소재별 `"central"`(중심) / `"brief"`(잠깐 나옴). 예 `{"따돌림":"central","죽음":"brief"}`. 없는 소재는 키를 넣지 않는다 |
| `profile_quality` | text not null default 'ok' | `'ok' \| 'thin'`. 줄거리·댓글이 빈약하면 `thin` |
| `profile_model` | text not null | 프로필을 쓴 모델 이름 |
| `profile_updated_at` | timestamptz not null default now() | |

**관객 반응 — 결과 화면 "먼저 본 사람들" 칸**

| 칸 | 타입 | 비고 |
|---|---|---|
| `audience_notes` | text[] not null default '{}' | 0~3줄 (§4-4) |
| `review_count` · `trailer_count` | int not null default 0 | 본 뒤 감상 댓글 수 · 예고편 댓글 수 |
| `has_evidence` | boolean not null default false | 요약의 근거 댓글이 충분했는가 |

**벡터** — `situation_vec` · `character_feel_vec` · `after_feel_vec`: `extensions.vector(512) not null`

**제약(check)**
- `cardinality(audience_notes) <= 3` — 화면 칸이 3줄까지다.
- `has_evidence or cardinality(audience_notes) = 0` — 근거 없이 요약이 있으면 지어낸 것이므로 저장 자체를 막는다.

### 4-2. 방향 10개 (`direction_scores` 키)

| 키 | 뜻 | 키 | 뜻 |
|---|---|---|---|
| `cry` | 실컷 울고 싶을 때 | `energy` | 힘을 얻고 싶을 때 |
| `comfort` | 위로받고 싶을 때 | `laugh` | 웃고 싶을 때 |
| `shift` | 기분을 바꾸고 싶을 때 | `thrill` | 짜릿하고 싶을 때 |
| `stay` | 지금 기분에 머물고 싶을 때 | `vent` | 답답함을 풀고 싶을 때 |
| `rest` | 아무 생각 없이 쉬고 싶을 때 | `think` | 곱씹고 싶을 때 |

10개 키를 모두 채운다. 빠지거나 0~1을 벗어나면 저장하지 않는다.

### 4-3. 민감한 소재 — 코드가 거른다

목록(15개): `죽음, 사별, 투병, 자살, 자해, 안락사, 학대, 아동학대, 따돌림, 성폭력, 폭력, 반려동물 죽음, 유산, 전쟁, 우울한 결말`

- 마음이 힘든 사람에게 그 일을 다시 떠올리게 하는 영화는 **AI 지시문으로 빼라고 하지 않고, AI가 보기 전에 코드가 뺀다.**
- 태그 하나만 믿지 않는다. `theme_levels`(가장 믿을 만함) · `sensitive_themes`(보조) · `tmdb_keywords` **세 칸을 겹쳐** 본다(한 태그에서 빠진 영화가 실제로 있었다). 단 성폭력·아동학대는 사람이 다시 판정해 둔 `theme_levels`만 본다(키워드로 거르면 해당 없는 영화까지 빠진다).
- `theme_levels`는 "중심인가 잠깐 나오는가"를 나눠 묻는다. 조심할 상황이면 잠깐 나오는 소재도 빼고, 아니면 중심인 것만 뺀다. 거르기 규칙 자체는 서버 코드(`lib/server/movieFilter.ts`)가 정한다.
- 적재 전 `theme_levels`가 비어 있는 영화가 없어야 한다. 새 영화는 소재 태그·키워드를 **프로필과 같은 적재 요청에** 넣는다(태그 없는 순간을 만들지 않는다).

### 4-4. `audience_notes` 쓰는 법

- 본 뒤 감상(`리뷰`) 댓글에서 **여러 사람이 공통으로 말한 반응**을 요약한다.
- 한 줄 **공백 포함 40자 이하**(폰 한 줄 약 23자), 해요체, 관객 반응임이 드러나게 쓴다. 예: "후반부 반전에 소름이 돋았다는 반응이 많아요"
- 댓글 문장을 그대로 옮기지 않는다(입력 댓글과 15자 이상 같으면 베낀 것으로 보고 거부). 스포일러·욕설·줄거리·위키 내용 금지.
- 근거 기준: 본 뒤 감상 댓글 **10개 이상**이면 `has_evidence = true`. 10~29개는 "~라는 반응이 있어요"처럼 약하게 쓴다. 10개 미만이면 `[]`.
- 화면 표시 전용이다. 추천 검색·AI 입력에는 쓰지 않는다.

### 4-5. 임베딩

- 모델 `google/gemini-embedding-001`, **512차원, 길이 1로 정규화.** Vercel AI Gateway를 거친다(Gemini 무료 API는 입력이 학습에 쓰일 수 있어 사용자 문장을 보낼 수 없다).
- 사용자 쪽 벡터도 반드시 같은 모델·차원으로 만든다. 다르면 비교가 의미 없다.
- Gateway 무료 한도(분당 5회)를 모든 작업이 같이 쓴다. 100개씩 묶고 요청 사이를 13초 띄우며, 429가 오면 기다렸다 다시 보낸다.

### 4-6. 벡터 색인을 만들지 않는다

- 영화는 1,000편 안팎이라 전체 비교가 충분히 빠르고, 검색은 상위 몇 편이 아니라 **모든 영화의 점수**가 필요하다.
- HNSW 같은 근사 색인은 거르기(where)와 같이 쓰일 때 결과가 빠지는 문제가 있다. 영화가 수만 편으로 늘 때 다시 검토한다.

---

## 5. `match_movies()` — 검색 함수

```
match_movies(q_feel, q_situation, q_direction, q_near : extensions.vector) → jsonb
```

| 받는 값 | 비교 대상 | 돌려주는 이름 |
|---|---|---|
| `q_feel` 사용자의 감정 문장 | `character_feel_vec` | `feel_sim` |
| `q_situation` 점수용 상황 문장(없으면 null). 보통 경험 문장, 조심할 상황이면 "필요한 것" 문장 | `situation_vec` | `sit_sim` |
| `q_direction` 고른 방향의 문장 | `after_feel_vec` | `dir_sim` |
| `q_near` 사용자의 실제 경험 문장(없으면 null) | `situation_vec` | `near_sim` (기록용: 내 아픈 경험과 너무 닮았나) |

- 유사도는 코사인 유사도(`1 - <=>`, 1에 가까울수록 닮음).
- **숫자만 계산해 돌려주고, 빼기·점수 합치기는 서버 코드가 한다**(`movieFilter.ts`·`movieScore.ts`). 비중을 바꿀 때 DB 함수를 고치지 않아도 되고, 왜 빠졌는지 기록하기 쉽다.
- 성인물(`adult`)만 함수 안에서 뺀다. 어떤 경우에도 추천하지 않기 때문이다.
- **줄(row)이 아니라 jsonb 배열 하나로** 돌려준다. Supabase Data API는 한 번에 1,000줄까지만 주므로, 영화가 1,000편을 넘으면 뒤쪽이 말없이 잘린다.
- 함께 돌려주는 칸: `tmdb_id, title, year, vote_count, review_count, ott_cache, direction_scores, theme_levels, sensitive_themes, tmdb_keywords`.
- `security invoker`, `stable`, service role만 실행.

---

## 6. 영화 데이터 넣는 순서

데이터 스크립트는 저장소 밖 `..\데이터 작업\영화 프로필\`에 둔다(원본 댓글이 저장소에 들어가지 않게). 명령은 그 폴더의 `README.md`를 따른다.

```
① 개인정보 검사 (pii_check.py → 0건)
② 댓글 거르기 filter.mjs    비하어·링크 규칙 + OpenAI 검열(harassment·hate·sexual)
                             violence만 걸린 건 빼지 않음("잔인하다" 같은 감상 오탐)
                             처음 한 번은 뺄 후보 표본을 사람이 보고 승인
③ 소재 태그 themes.mjs       theme_levels
④ 프로필 생성 profile.mjs    영화 1편 = 파일 1개, 검증 실패면 1번 다시 묻고 그래도 실패면 failed로 넘어감
⑤ 말투 다듬기 fix_tone        해요체·40자·관객 표시
⑥ 적재 load.mjs              임베딩 3개 + TMDB OTT·등급 + upsert
⑦ 점검 check.mjs             개인정보 0, 비하어 0, 40자 초과 0, theme_levels 빈 칸 0
⑧ 개인정보 검사 다시 (0건)
```

- **입력이 바뀐 영화만 다시 만든다.** 줄거리·출처·고른 댓글로 지문(해시)을 만들어 비교한다. 사람이 검수한 영화(`reviewed: true`)는 `--force` 없이 다시 만들지 않는다.
- AI 하루 한도에 걸리면 지금까지 결과를 저장하고 멈춘다. 다음 날 같은 명령으로 이어서 돌린다.
- 새 영화와 기존 영화를 한 번에 섞어 적재하지 않는다(`--ids`로 나눈다).
- 영화를 늘릴 때는 OTT·평가 수 외에 **리뷰 댓글이 충분한 영화**를 선정 조건에 넣는다. 그렇지 않으면 한줄평이 안 생기는 영화가 많아진다.
- 서비스를 끝내면 수집한 댓글 묶음과 중간 파일(`profiles/`·`filter/`·`cache/`)을 지운다(YouTube 약관).

---

## 7. 적용 확인

```sql
-- 표와 칸 수
select table_name, count(*) from information_schema.columns
where table_schema = 'public' group by 1;
-- RLS가 켜져 있는지 (모두 true)
select relname, relrowsecurity from pg_class
where relname in ('request_counts', 'service_flags', 'movies');
-- 적재 품질
select count(*) total,
       count(*) filter (where has_evidence) with_notes,
       count(*) filter (where theme_levels is null) no_theme   -- 0이어야 함
from public.movies;
```
