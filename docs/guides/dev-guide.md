# feelm 개발 가이드

feelm을 **어떻게 만들고, 어떻게 나눠서 일할지** 정리한 문서예요.
무엇을 만들지는 설계 문서([docs/designs/feelm-v1.md](../designs/feelm-v1.md))에 있어요.

---

## 0. 비개발 팀원용 요약

- feelm은 **Next.js 하나로** 화면과 서버를 함께 만들고, **Vercel**에 배포해요.
- 개발자가 PR(작업 결과를 합쳐 달라는 요청)을 올리면 Vercel이 **미리보기 링크**를 자동으로 만들어요. 그 링크로 바뀐 화면을 직접 눌러 보고 의견을 주시면 돼요.
- main에 합쳐지면 실제 서비스 주소에 자동으로 반영돼요.

여기서부터는 개발자용이에요.

---

## 1. 결정: 왜 Next.js 하나로 만드나요?

| 이유 | 설명 |
|---|---|
| 마감이 짧아요 | 화면과 서버를 한 저장소, 한 배포로 관리해서 설정할 게 적어요 |
| 서버가 잠들지 않아요 | Render 무료 서버는 15분 동안 요청이 없으면 잠들고, 깨는 데 약 1분이 걸려요. Vercel 함수도 오랜만에 불리면 켜지는 시간이 조금 있지만 훨씬 짧아요 |
| 시간 제한이 넉넉해요 | Vercel 무료(Hobby) 플랜도 요청 1번에 최대 300초까지 실행돼요. 우리 목표(15초 시간 초과)에는 충분해요 |
| 백엔드 역할이 그대로 있어요 | API 설계, LLM 호출, 추천 로직, DB, 요청 제한은 모두 서버 코드로 따로 담당해요 |

> 설계 문서에는 아직 "React(Vite) vs Next.js"와 "서버는 Render"가 남아 있어요. PO 확인 후 설계 문서에도 반영해요.

---

## 2. 전체 구조

```
[브라우저]                        [Vercel 서버]                     [외부 서비스]
 화면, 버튼, 애니메이션    ──▶   app/api/*  (API 주소)    ──▶   OpenAI, TMDB
 GA 이벤트 전송                   lib/server/* (실제 로직)  ──▶   Supabase DB
 └──── 프론트 담당 ────┘          └──── 백엔드 담당 ────┘
                  ▲
          types/api.ts  ← 둘이 함께 정하는 "약속" (요청과 응답의 모양)
```

식당에 비유하면 프론트는 **홀**(손님이 보는 공간), 백엔드는 **주방**, `types/api.ts`는 **메뉴판**이에요.
메뉴판만 먼저 정해 두면 홀과 주방이 동시에 준비할 수 있어요.

---

## 3. 폴더 구조와 담당

담당자 기준은 [CLAUDE.md §2 파일 주인](../../CLAUDE.md)이 원본이에요. 이 그림은 개발자가 보기 쉽게 펼친 것이고, 다르면 CLAUDE.md를 따라요.

⚙️ 동훈(서버) · 🎨 민주(화면) · 🖌️ 태오(디자인) · 📣 서영(마케터) · 📋 우현(PO) · 🤝 같이 쓰는 파일

```
feelm/
├─ app/
│  ├─ layout.tsx               🎨  모든 화면 공통 틀 (GA 스크립트 등)
│  ├─ page.tsx                 🎨  첫 화면 (OTT 선택, 입력, 감정 방향 묻기, 과정 연출)
│  ├─ result/page.tsx          🎨  결과 화면
│  ├─ review/page.tsx          🎨  "보고 나니 어때?" 후기 화면
│  ├─ components/              🎨  버튼, 카드, 연출 등 화면 조각
│  ├─ globals.css              🖌️  색·글꼴·여백 변수
│  └─ api/                     ⚙️  API 주소 (입구 역할만, 로직은 lib/server로)
│     ├─ warm/route.ts             서버 미리 깨우기 (첫 화면이 열릴 때 1번)
│     ├─ emotion/route.ts          1단계: 감정 읽기
│     ├─ recommend/route.ts        2단계: 추천 1편 + 고민했던 후보
│     ├─ movie/[id]/route.ts       후기 요약·줄거리 번역 (따로 받아 채우기)
│     ├─ feedback/route.ts         좋아요/싫어요 저장
│     ├─ review/route.ts           후기 저장
│     └─ click/route.ts            "보러 가기" 클릭 기록
├─ lib/
│  ├─ server/                  ⚙️  서버 로직
│  │  ├─ openai.ts                 감정 읽기, 후보 8편 받기
│  │  ├─ tmdb.ts                   영화 정보, OTT 제공 여부 조회
│  │  ├─ recommend.ts              후보 → 내 OTT 필터 → 1편 고르기
│  │  ├─ db.ts                     Supabase 읽기/쓰기
│  │  ├─ rateLimit.ts              요청 제한 (IP당 분당·하루 횟수, 서비스 하루 상한)
│  │  ├─ crisisWords.ts            위기 단어 목록 + 확인 함수 (AI 부르기 전에 확인)
│  │  └─ coldStart.ts              서버 복사본이 새로 뜬 뒤 첫 요청인지 기록
│  └─ client/                  🎨  API 호출 함수, GA 이벤트 전송
├─ types/
│  └─ api.ts                   🤝  API 요청·응답 모양, 오류 코드, 감정·방향 ID, GA 이벤트 이름 (동훈·민주)
├─ content/
│  └─ copy.ts                  🤝  화면 문구(🖌️ 태오 구역) · 소개 문구(📣 서영 구역)
├─ public/images/              🖌️  이미지
├─ supabase/                   ⚙️  DB 표 정의
├─ tests/                      🎨  Playwright 자동 테스트 (7절)
├─ docs/                       📋  설계 문서 (docs/marketing/은 📣)
│  └─ guides/dev-guide.md      🤝  이 가이드 (동훈·민주, 이 파일만 바꾸는 작은 PR)
├─ package.json                🤝  패키지 목록 (lock 파일과 함께, 따로 PR)
├─ .env.example                📋  필요한 키 이름 목록 (값은 비워 둠)
└─ .env.local                  각자  내 컴퓨터의 비밀 키 (깃에 안 올라감)
```

- 화면 파일 이름과 API 이름은 예시예요. 11/25 약속 정하기(5절)에서 확정해요.
- `/api/emotion`은 v1부터 써요. v0는 `/api/warm`과 `/api/recommend`만 써요 (5절).
- 화면을 몇 페이지로 나눌지는 디자인이 나온 뒤 프론트가 정해요.

---

## 4. 팀 규칙

규칙의 원본은 [CLAUDE.md §2·§3](../../CLAUDE.md)이에요. 여기서는 프론트·백엔드 협업에 필요한 것만 이유와 함께 요약해요.

1. **화면은 `app/api/`를 통해서만 서버와 대화해요.** Server Actions(화면 코드에서 서버 함수를 바로 부르는 기능)는 쓰지 않아요. 프론트와 백엔드의 경계가 흐려지기 때문이에요.
2. **`lib/server/` 파일 맨 위에 `import "server-only";`를 넣어요.** 화면 코드가 실수로 이 파일을 불러오면 빌드가 실패해서, 비밀 키가 브라우저로 새는 걸 막아 줘요.
3. **비밀 키 이름에는 `NEXT_PUBLIC_`을 붙이지 않아요.** 붙은 값은 브라우저에 그대로 보여요.
4. **브라우저는 Supabase에 직접 접근하지 않아요.** 모든 DB 읽기·쓰기는 `app/api/`를 거쳐요.
5. **같이 쓰는 파일은 그 파일만 바꾸는 작은 PR로 따로 올려요.**
   - `types/api.ts`: 한 사람이 PR을 올리면 다른 한 사람이 확인해요. 동훈·민주 둘 다 확인한 뒤 머지해요.
   - `package.json`·`package-lock.json`: 패키지 추가·삭제만 담은 PR로, 두 파일을 함께 커밋해요.
   - `content/copy.ts`: 태오·서영 담당이에요. 개발자는 고치지 않아요 (아래 6번).
6. **화면에 보이는 문구는 `content/copy.ts`에서 가져와요.**
   - 화면 코드(민주)는 문구를 직접 쓰지 않아요. 오류 안내, 109 안내, 버튼 글자도 마찬가지예요.
   - 서버(동훈)도 화면 문구를 만들어 보내지 않아요. **코드값**(`error: 'rate_limited'`, `relaxed.ott: true`)만 보내고, 화면이 그 코드에 맞는 문구를 `copy.ts`에서 골라요. 서버가 보내는 문장은 AI가 만든 문장(말 걸기, 추천 이유)뿐이에요.
   - 새 문구가 필요하면 태오에게 키 이름(예: `error.rate_limited`)을 요청해요. 기다리지 않도록 **11/25에 오류 코드 7개와 위기 안내 키를 먼저 만들어 달라고** 부탁해요.

---

## 5. 작업 순서

### v0와 v1은 서버 구조가 달라요

| | v0 (11/26 첫 배포) | v1 (11/30 마감) |
|---|---|---|
| 사용자가 하는 일 | 한 줄 입력 → 결과 | 한 줄 입력 → **방향 고르기** → 결과 |
| AI 호출 | 1번 (감정·말 걸기·후보를 한 번에) | 2번 (① 감정 읽기 → ② 추천) |
| API | `/api/recommend` 하나 | `/api/emotion` + `/api/recommend` |

> **v0는 `/api/recommend` 하나로 만들어요 (11/25 결정).** 설계 문서 v0 정의(AI 호출 1번) 그대로예요. 서버 안의 추천 방식(예: 영화 DB + 임베딩 검색)을 나중에 바꿔도 `types/api.ts` 모양을 지키면 화면 코드는 그대로 둬요.

### 날짜별 순서

| 날짜 | 🎨 프론트 | ⚙️ 백엔드 | 🤝 함께 |
|---|---|---|---|
| **11/25(수) 오전** | Next.js 프로젝트 생성 PR(뼈대만, 아래 참고), Vercel 연결 | Supabase 테이블 생성, 환경변수 등록 | `types/api.ts` v0·v1 모양, 오류 코드, 위기 응답 확정 → 뼈대 PR 다음에 작은 PR로 |
| **11/25(수) 오후** | 가짜 데이터로 입력·결과 화면 | **고정된 가짜 응답** API 배포 | 미리보기 링크에서 가짜 응답으로 흐름 연결 확인 |
| **11/26(목) 오전** | 실제 API 연결, 오류 화면, GA 핵심 이벤트 | 실제 AI·TMDB 연결 + **v0 최소 안전장치** | |
| **11/26(목) 오후** | 미리보기 링크로 화면 확인 | 추천 10건으로 모델 비교 (품질 + 호출 시간) | **v0 main 머지 → 배포**, 배포 주소에서 끝까지 동작 확인 |
| 11/27(금) | Playwright 안정성 테스트 (7절) | v1 #1 전체 안전장치, `/api/emotion` 분리 | |
| 11/30(월) | 마감 전 Playwright 전체 확인, GA DebugView 확인 | | **v1 마감 배포** |

- **Next.js 뼈대 PR은 한 번만 있는 예외예요.** 프로젝트를 만드는 명령(`create-next-app`)은 `package.json`, `app/layout.tsx`, `app/page.tsx`, `app/globals.css`(태오 담당), `.gitignore`(PO 담당)를 한꺼번에 만들어요. 그래서 민주가 팀 채팅에 먼저 알리고, 다른 기능 없이 **뼈대만 담은 PR을 가장 먼저** 머지해요. 이때 `.gitignore`는 새로 만들어진 것으로 덮어쓰지 말고 main에 있는 것을 그대로 둬요. 다른 사람은 이 PR이 머지된 뒤에 브랜치를 만들어요.
- **v0 최소 안전장치**: 빈 입력·300자 초과 거절, 위기 단어 확인 + 109 안내, IP당 분당 20회·하루 100회, 서비스 하루 상한. 11/26에 마케터가 배포 주소를 공개로 공유하기 때문에 **v0에 반드시 넣어요** (설계 문서 "범위 단계").
- 배포 단계에서는 Vercel 환경변수를 등록하고, 함수 지역을 Supabase와 가까운 곳으로 맞춰요.

**왜 백엔드가 가짜 응답부터 만드나요?**
프론트가 실제 API 주소로 일찍 연결해 볼 수 있어서, 연결 단계에서 생길 문제가 줄어들어요.

### 오류 코드 (설계 문서 기준, 모든 API 공통)

| 코드 | 언제 | HTTP 상태 | 화면 문구 (설계 문서 예시, 확정은 `copy.ts`) |
|---|---|---|---|
| `invalid_input` | 입력이 비었거나 300자 초과 | 400 | (디자인팀 문구) |
| `rate_limited` | IP당 분당 20회·하루 100회 초과 | 429 | "잠깐 쉬었다가 다시 해 주세요" |
| `daily_cap` | 서비스 전체 하루 상한 도달 | 429 | "오늘은 추천을 쉬어요" |
| `budget_exhausted` | OpenAI 충전금 소진 (결제·크레딧 오류) | 503 | "오늘은 추천을 쉬어요" |
| `timeout` | 서버 전체 15초 초과 | 504 | "지금 조금 느려요, 다시 해 볼까요?" |
| `ai_invalid` | AI 응답 형식 오류 (1회 재시도 후에도) | 502 | 오류 화면 + 다시 시도 |
| `no_provider` | 국내 OTT에 볼 수 있는 곳이 아예 없음 | 200 | "지금은 볼 수 있는 곳이 없어요" + 다시 추천받기 |

**서버와 화면의 약속**
- 서버는 오류일 때도 **항상 JSON**(`{ ok: false, error }`)을 보내요. 화면은 HTTP 상태가 아니라 `error` 값을 보고 문구를 골라요.
- 그래도 JSON이 아닌 응답이 올 수 있어요(Vercel 함수가 강제로 끊기거나 네트워크가 끊긴 경우). 화면은 이럴 때 `timeout`과 같은 화면을 보여 줘요.
- 화면은 요청을 **20초**가 지나면 스스로 끊어요(서버 15초 + 여유). 사용자가 끝없이 기다리지 않게 하려는 거예요.

### `types/api.ts` 예시 (모양만 예시, 11/25에 확정)

GA로 보낼 값 중 `latency_ms`, `cold_start`, `on_my_ott` 같은 값은 **서버만 알아요.** 그래서 응답의 `meta`에 담아 보내고, 화면은 그 값을 그대로 GA로 보내요.

```ts
export type ApiError =
  | 'invalid_input'
  | 'rate_limited'
  | 'daily_cap'
  | 'budget_exhausted'
  | 'timeout'
  | 'ai_invalid'
  | 'no_provider';

// 감정·방향은 화면 문구가 아니라 ID로 주고받아요. 한국어 이름은 content/copy.ts에 있어요.
// 실제 목록은 11/26 감정 목록·방향 칩 확정 때 채워요.
export type EmotionId = 'tired' | 'sad' | 'anxious' /* ... 8개 */;
export type DirectionId = string; // 감정별 방향 칩 ID (11/26 확정)

// 결과 화면에 필요한 영화 정보 (TMDB에서 서버가 모아 줌)
export type Movie = {
  id: number;                  // TMDB 영화 ID (싫어요 목록·GA의 movie_id)
  title: string;               // 한국어 제목
  originalTitle: string;
  year: number;
  posterUrl: string;           // 포스터 없는 영화는 서버가 미리 뺌
  overview: string;            // 줄거리 (번역 실패 시 영어 그대로)
  runtime: number | null;      // 분, 모르면 null
  rating: number | null;       // TMDB 평점, 평가 수가 적으면 null
  voteCount: number;
};

// 위기 표현일 때: 영화 정보 없이 이것만 보냄 (v0는 recommend, v1은 emotion에서)
export type CrisisResponse = { ok: true; crisis: true };

// v0 추천 요청 (AI 1번, 방향 묻지 않음)
export type RecommendRequestV0 = {
  text: string;                // 사용자 입력 (서버에 저장하지 않음)
  myOtt: string[];             // 빈 배열 = "상관없어요"
  skipCrisisCheck?: boolean;   // "괜찮아요, 영화 추천 볼게요"를 누른 뒤 다시 보낼 때
};

// v1 추천 요청 (1단계 감정 읽기 뒤)
export type RecommendRequest = {
  text: string;                // 2단계도 사용자 문장을 보고 말 걸기·후보를 만듦
  emotion: EmotionId;          // 1단계 결과
  runtimeMax: number | null;   // 1단계 결과 (상영시간 조건, 분)
  direction: DirectionId | 'skip'; // 고른 방향, "그냥 골라줘"는 'skip'
  myOtt: string[];
  dislikedMovieIds: number[];  // 브라우저 싫어요 목록 (최근 50편)
  shownMovieIds: number[];     // 이번 세션에서 이미 보여 준 영화 (다시 추천받기용)
};

export type Provider = {
  id: string;
  name: string;
  type: 'flatrate' | 'free' | 'rent_buy';
  isMyOtt: boolean;
  url: string;                 // 서버가 정해진 OTT 주소 형식 안에서만 만듦
  linkType: 'play' | 'search' | 'detail' | 'tmdb'; // OTT마다 다를 수 있어 여기에 둠
};

export type RecommendResponse =
  | {
      ok: true;
      crisis?: false;
      recommendationId: string;
      emotion: EmotionId;                                // GA용 (v0는 AI가 짐작한 값)
      direction: DirectionId;                            // GA용 (v0는 AI가 짐작한 값)
      message: string;                                   // 말 걸기 (AI 문장)
      movie: Movie & { reason: string; providers: Provider[] }; // reason = 추천 이유 (AI 문장)
      candidates: {                                      // 고민했던 후보
        id: number;
        title: string;
        skip:                                            // 뺀 이유
          | { kind: 'ai'; text: string }                 // AI가 쓴 이유 → 그대로 표시
          | { kind: 'not_on_my_ott' | 'too_long' };      // 필터에서 빠짐 → 화면이 copy.ts 문구로 표시
      }[];
      relaxed: { ott: boolean; runtime: boolean };       // 0편이라 조건을 푼 경우 (둘 다 풀 수도 있음)
      meta: {                                            // 화면이 GA로 그대로 보낼 값
        latencyMs: number;
        coldStart: boolean;
        onMyOtt: boolean;
        runtimeFilter: boolean;
        excludedCount: number;                           // 싫어요 목록으로 뺀 후보 수 (v1)
      };
    }
  | CrisisResponse
  | { ok: false; error: ApiError };
```

- `relaxed.runtime`이 GA의 `runtime_relaxed` 값이에요.
- `client_wait_ms`(화면이 기다린 시간)는 서버가 모르니까 화면이 직접 재요.
- `/api/feedback`, `/api/review`, `/api/click`, `/api/movie/[id]`의 모양은 v1 작업을 시작하기 전에 같은 방식으로 `types/api.ts`에 추가해요. v0에는 필요 없어요.
- `/api/click`은 화면이 `navigator.sendBeacon`(페이지를 떠나도 끝까지 보내는 브라우저 기능)으로 불러요. 이 요청은 본문 형식이 JSON 헤더 없이 올 수 있어서, 서버는 본문을 글자로 받아 직접 JSON으로 읽어요.

### 위기 표현 처리

1. 서버는 **AI에 보내기 전에** `lib/server/crisisWords.ts`의 목록으로 입력을 확인해요. 걸리면 AI를 부르지 않고 `{ ok: true, crisis: true }`를 돌려줘요. v1에서는 AI 응답의 `crisis`가 true일 때도 똑같이 돌려줘요. 화면은 둘을 구분하지 않아요.
2. 화면은 상담 안내(자살예방 상담전화 109)와 "괜찮아요, 영화 추천 볼게요" 버튼을 보여 주고, GA에는 `crisis_shown`만 보내요 (문장·감정 없음). 이 순간은 DB에 저장하지 않아요.
3. 버튼을 누르면 같은 입력에 `skipCrisisCheck: true`를 붙여 다시 보내요. 이 요청도 요청 제한·입력 검사는 그대로 거쳐요.
   - 브라우저가 처음부터 이 값을 붙이면 위기 확인을 건너뛸 수 있어요. 다만 영향을 받는 사람이 본인뿐이라 **일부러 허용해요.**
4. 그 뒤에는 평소 추천과 똑같이 추천 ID를 받고, 좋아요/싫어요·후기·클릭 기록·GA가 모두 동작해요.

**위기 단어 목록 (⚙️ 백엔드 담당, v0 전까지)**
- 백엔드가 단어 초안과 확인 함수를 만들고, PO가 단어를 한 번 검토해요. 놓치면 109 안내가 안 뜨는 안전 기능이라 두 사람이 봐요.
- 넓게 잡아요. 잘못 걸려도 사용자는 "괜찮아요" 버튼으로 바로 넘어가지만, 놓치면 안내가 아예 안 떠요.
- 띄어쓰기 변형에 걸리도록 공백을 빼고 비교해요 (예: "죽고 싶" = "죽고싶").

### `cold_start` (서버가 막 켜진 뒤 첫 요청인지)

Vercel은 요청이 몰리면 서버 복사본(인스턴스)을 여러 개 띄웠다가 지워요. 그래서 `cold_start`의 뜻은 **"이 복사본이 새로 뜬 뒤 첫 요청"**이에요. 파일 맨 위 변수로 기억해요.

```ts
// lib/server/coldStart.ts — 복사본마다 처음 한 번만 true
let firstRequest = true;
export function takeColdStart() {
  const value = firstRequest;
  firstRequest = false;
  return value;
}
```

- 첫 화면이 열리면 서버에 가벼운 깨우기 요청을 1번 보내는 것(설계 문서 추천 흐름 0번)은 그대로 둬요. 코드가 짧고 해가 없어요.

---

## 6. 환경변수 (비밀 키)

| 이름 (예시) | 어디에 쓰나 | 브라우저 노출 |
|---|---|---|
| `OPENAI_API_KEY` | 감정 읽기, 추천 | ❌ 절대 안 됨 |
| `TMDB_API_KEY` | 영화 정보 | ❌ 절대 안 됨 |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | DB | ❌ 절대 안 됨 |
| `NEXT_PUBLIC_GA_ID` | GA4 이벤트 | ⭕ 괜찮음 |
| `NEXT_PUBLIC_APP_VERSION` | 모든 GA 이벤트의 `app_version` (`v0` → `v1-dev` → `v1`) | ⭕ 괜찮음 |

- 내 컴퓨터: `.env.example`을 `.env.local`로 복사해서 값을 채워요. `.env.local`은 `.gitignore`에 들어 있어서 깃에 올라가지 않아요.
- 배포: Vercel 프로젝트 설정 → Environment Variables에 등록해요.
- `.env.example`(키 이름 목록)은 PO 담당 파일이에요. 새 키가 필요하면 PR "요청" 칸에 적어요.
- `app_version`은 화면 코드에 직접 쓰지 않고 이 값을 읽어요. 설계 문서 규칙(11/26 `v0`, 11/27~29 `v1-dev`, 11/30부터 `v1`)에 맞춰 Vercel에서 값을 바꾸고 다시 배포해요.
- 키를 실수로 커밋했다면 지워도 기록에 남아요. **바로 팀에 알리고 키를 새로 발급**받아요.

---

## 7. 테스트 (Playwright, 🎨 프론트 담당)

설계 문서에서 자동 테스트는 민주 담당이에요. 테스트 파일은 `tests/`에 둬요.

| 언제 | 무엇을 테스트 |
|---|---|
| 배포 전마다 | 핵심 흐름: 입력 → (방향) → 결과 → 보러 가기 |
| 11/27 안정성 체크 | 빈 입력, 300자 초과, 서버 오류, 시간 초과, 빈 화면(포스터·줄거리 없음 등), 오류 코드별 화면, 위기 안내 화면 |
| v1 | 같은 브라우저에서 싫어요한 영화가 추천·"고민했던 후보"에 다시 안 나오는지 |
| 11/30 마감 전 | 전체 흐름 + GA DebugView로 이벤트 확인 |

- Playwright의 `page.route`로 서버 응답을 가짜로 바꿔 끼우면, 백엔드가 완성되기 전에도 오류 화면 테스트를 만들 수 있어요.

---

## 8. Git 작업 방식

순서와 규칙은 [CONTRIBUTING.md](../../CONTRIBUTING.md)를 따라요 (브랜치 이름, push 전에 main 합치기와 `npm run build`, PR 3칸, Squash 머지). 개발자 둘이 특히 챙길 것만 적어요.

- 브랜치 예: `feature/recommend-api`(동훈), `feature/result-page`(민주)
- 충돌은 같이 쓰는 파일(`types/api.ts`, `package.json`·lock 파일, `content/copy.ts`)에서 나요. 그래서 이 파일들은 작은 PR로 **먼저** 머지하고, 머지 알림을 보면 바로 main을 받아요.
- PR을 올리면 Vercel 미리보기 링크가 PR에 자동으로 달려요. 리뷰할 때 그 링크로 직접 눌러 보세요.
