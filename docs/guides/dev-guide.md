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

🎨 프론트 · ⚙️ 백엔드 · 🤝 공동

```
feelm/
├─ app/
│  ├─ page.tsx                 🎨  첫 화면 (OTT 선택, 입력, 감정 방향 묻기, 과정 연출)
│  ├─ result/page.tsx          🎨  결과 화면
│  ├─ review/page.tsx          🎨  "보고 나니 어때?" 후기 화면
│  ├─ components/              🎨  버튼, 카드, 연출 등 화면 조각
│  └─ api/                     ⚙️  API 주소 (입구 역할만, 로직은 lib/server로)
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
│  │  └─ rateLimit.ts              요청 제한 (IP당 분당·하루 횟수, 서비스 하루 상한)
│  └─ client/                  🎨  API 호출 함수, GA 이벤트 전송
├─ types/
│  └─ api.ts                   🤝  API 요청·응답 모양 (메뉴판)
├─ .env.local                  ⚙️  비밀 키 (GitHub에 올리지 않음)
└─ .env.example                ⚙️  필요한 키 이름 목록 (값은 비워 둠)
```

- 화면 파일 이름과 API 이름은 예시예요. 1단계(약속 정하기)에서 확정해요.
- 화면을 몇 페이지로 나눌지는 디자인이 나온 뒤 프론트가 정해요.

---

## 4. 팀 규칙

1. **화면은 `app/api/`를 통해서만 서버와 대화해요.**
   Next.js의 Server Actions(화면 코드에서 서버 함수를 바로 부르는 기능)는 쓰지 않아요. 프론트와 백엔드의 경계가 흐려지기 때문이에요.
2. **`lib/server/`의 모든 파일 맨 위에 `import 'server-only'`를 넣어요.**
   화면 코드가 실수로 이 파일을 불러오면 빌드가 실패해요. 비밀 키가 브라우저로 새는 걸 막아 줘요.
3. **비밀 키 이름에는 `NEXT_PUBLIC_`을 붙이지 않아요.**
   이 말이 붙은 값은 브라우저에 그대로 보여요. GA 측정 ID처럼 공개돼도 괜찮은 값에만 붙여요.
4. **`types/api.ts`를 바꾸는 PR은 상대 개발자가 꼭 확인해요.**
   두 사람이 같이 건드리는 파일은 이것 하나뿐이에요.
5. **브라우저는 Supabase에 직접 접근하지 않아요.** 모든 DB 읽기·쓰기는 `app/api/`를 거쳐요. (설계 문서 보안 규칙)

---

## 5. 작업 순서

| 단계 | 🎨 프론트 | ⚙️ 백엔드 | 🤝 함께 |
|---|---|---|---|
| ① 약속 정하기 | | | `types/api.ts`에 API별 요청·응답 모양과 오류 코드 작성 |
| ② 따로 만들기 | 가짜 데이터로 화면 완성 (입력 → 감정 방향 → 연출 → 결과 → 후기) | API가 먼저 **고정된 가짜 응답**을 돌려주게 만들기 → 실제 로직(OpenAI, TMDB, DB)으로 하나씩 교체 | |
| ③ 연결 | 가짜 데이터를 실제 API 호출로 교체, 오류·시간 초과 화면 연결 | 오류·시간 초과·요청 제한 응답 다듬기 | 미리보기 링크로 같이 테스트 |
| ④ 배포 | 미리보기 링크로 화면 확인 | Vercel 환경변수 등록, 함수 지역을 Supabase와 가까운 곳으로 설정 | main에 머지하면 자동 배포 |

**왜 백엔드가 가짜 응답부터 만드나요?**
프론트가 실제 API 주소로 일찍 연결해 볼 수 있어서, ③ 연결 단계에서 생길 문제가 줄어들어요.

### `types/api.ts` 예시

```ts
// 2단계: 추천 요청 (모양만 예시, ① 단계에서 확정)
export type RecommendRequest = {
  emotion: string;          // 1단계에서 받은 감정
  direction: string;        // 사용자가 고른 방향
  myOtt: string[];          // 내 OTT 목록
  dislikedMovieIds: number[]; // 싫어요한 영화 (다시 추천하지 않기)
};

export type RecommendResponse =
  | { ok: true; recommendationId: string; movie: Movie; candidates: Movie[] }
  | { ok: false; error: 'rate_limited' | 'daily_cap' | 'timeout' | 'no_result' };
```

---

## 6. 환경변수 (비밀 키)

| 이름 (예시) | 어디에 쓰나 | 브라우저 노출 |
|---|---|---|
| `OPENAI_API_KEY` | 감정 읽기, 추천 | ❌ 절대 안 됨 |
| `TMDB_API_KEY` | 영화 정보 | ❌ 절대 안 됨 |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | DB | ❌ 절대 안 됨 |
| `NEXT_PUBLIC_GA_ID` | GA4 이벤트 | ⭕ 괜찮음 |

- 내 컴퓨터: `.env.local` 파일에 넣어요. 지금 `.gitignore`에는 `.env`만 있어서, Next.js 프로젝트를 만들 때 `.env*.local`도 들어갔는지 꼭 확인해요.
- 배포: Vercel 프로젝트 설정 → Environment Variables에 등록해요.
- 키를 실수로 커밋했다면 지워도 기록에 남아요. **바로 팀에 알리고 키를 새로 발급**받아요.

---

## 7. Git 작업 방식

기본 규칙은 [CONTRIBUTING.md](../../CONTRIBUTING.md)를 따라요. 개발에서 추가로 지킬 것만 적어요.

- 기능마다 브랜치를 만들어요. 예: `feature/recommend-api`(백엔드), `feature/result-page`(프론트)
- 담당 폴더가 나뉘어 있어서 충돌은 거의 `types/api.ts`에서만 생겨요.
- PR을 올리면 Vercel 미리보기 링크가 PR에 자동으로 달려요. 리뷰할 때 그 링크로 직접 눌러 보세요.
