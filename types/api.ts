// 서버(동훈)와 화면(민주)의 약속: API 요청·응답 모양, 오류 코드, OTT ID, GA 이벤트 이름.
// 2026-11-25 동훈·민주 협의 결과 기준 (v0 API만 확정, v1은 작업 시작 전에 추가).
// - 데이터 칸 이름은 snake_case (C6)
// - 이미지는 TMDB 경로(`/abc.jpg`)만 보내고, 화면이 크기에 맞춰 주소 앞부분을 붙임 (C7)
// - 화면 문구는 보내지 않음. 서버는 코드값만, 문장은 AI가 만든 것(말 걸기·추천 이유)만 보냄

// ── 오류 코드 (모든 API 공통) ──────────────────────────────
// 서버는 오류일 때도 항상 JSON `{ ok: false, error }`를 보냄. 화면은 HTTP 상태가 아니라 이 값으로 판단 (D2).
export type ApiError =
  | 'invalid_input'    // 빈 입력·300자 초과 (400)
  | 'rate_limited'     // IP당 분당 20회·하루 100회 초과 (429)
  | 'daily_cap'        // 서비스 전체 하루 상한 (429)
  | 'budget_exhausted' // OpenAI 충전금 소진 (503)
  | 'timeout'          // 서버 15초 초과 (504)
  | 'ai_invalid'       // AI 응답 형식 오류, 1회 재시도 후에도 (502)
  | 'no_provider';     // 국내 OTT에 볼 수 있는 곳이 없음 (200)

export type ErrorResponse = { ok: false; error: ApiError };

// ── OTT ID (B2: 영어 ID로 주고받음, TMDB 숫자와 바꾸는 표는 서버가 가짐) ──
export type OttId = 'netflix' | 'tving' | 'coupang' | 'disney' | 'wavve' | 'watcha';

// ── 감정·방향 ID (태오 시트 "FEELM 감정·방향 값 목록" 2026-11-25 기준) ──
// 영어 값은 서버·화면·GA가 주고받는 값이라 철자를 시트와 똑같이 유지한다.
// 한글(감정 이름·"지금 마음이 ○○" 문구·방향 칩 문구)은 content/copy.ts에 이 ID를 열쇠로 둔다.
export const EMOTIONS = ['sad', 'tired', 'anxious', 'angry', 'lonely', 'listless', 'excited', 'happy'] as const;
export type EmotionId = (typeof EMOTIONS)[number];

// GA direction 값. comfort·thrill은 감정마다 칩 문구가 다르지만 GA에선 하나로 묶고,
// 필요하면 함께 보내는 emotion으로 나눠 본다(서영 확인). AI에도 감정을 같이 넘겨 뜻을 구분한다.
export const DIRECTIONS = ['cry', 'comfort', 'shift', 'stay', 'rest', 'energy', 'laugh', 'thrill', 'vent', 'think'] as const;
export type DirectionId = (typeof DIRECTIONS)[number];

// 감정별 방향 칩(화면에 보이는 순서) + "그냥 골라 주세요"이고 AI 짐작도 없을 때 쓰는 기본 방향
export const EMOTION_DIRECTIONS: Record<EmotionId, { options: DirectionId[]; default: DirectionId }> = {
  sad:      { options: ['cry', 'comfort', 'shift', 'stay'], default: 'comfort' },
  tired:    { options: ['rest', 'energy', 'laugh'],         default: 'rest' },
  anxious:  { options: ['comfort', 'thrill', 'energy'],     default: 'comfort' },
  angry:    { options: ['vent', 'laugh', 'comfort'],        default: 'vent' },
  lonely:   { options: ['comfort', 'cry', 'laugh', 'stay'], default: 'comfort' },
  listless: { options: ['rest', 'energy', 'thrill'],        default: 'rest' },
  excited:  { options: ['stay', 'thrill', 'laugh'],         default: 'stay' },
  happy:    { options: ['thrill', 'laugh', 'think'],        default: 'thrill' },
};

// ── v0 추천 요청: POST /api/recommend ─────────────────────
export type RecommendRequestV0 = {
  text: string;                // 사용자 문장 1~300자. 칩을 눌렀으면 칩 문장 (서버·DB·GA에 저장하지 않음)
  chip_id?: string;            // 예시 칩을 눌러 보냈을 때만 (B1, 예: 'chip_3')
  my_ott: OttId[];             // 빈 배열 = "상관없어요". v0는 받기만 하고 거르지 않음 (A2, 필터는 v1)
  skip_crisis_check?: boolean; // 위기 안내에서 "영화 추천 계속 볼게요"를 누른 뒤 같은 문장으로 다시 보낼 때 (B3)
};

// ── 결과 화면 영화 정보 (C1·C2·C4) ──────────────────────────
export type Movie = {
  id: number;                  // TMDB 영화 ID (GA movie_id)
  title: string;               // 한국어 제목
  original_title: string;
  year: number;                // 개봉 연도
  poster_path: string;         // TMDB 이미지 경로. 포스터 없는 영화는 서버가 미리 뺌
  overview: string;            // 줄거리 (한국어가 없으면 영어 그대로)
  runtime: number | null;      // 분. 모르면 null → 화면이 칸 숨김 (C5)
  rating: number | null;       // TMDB 평점. 평가 수가 적으면 null → 화면이 칸 숨김 (C5)
  vote_count: number;          // 평가한 사람 수
  genres: string[];            // 한국어 장르 이름
  still_paths: string[];       // 스틸컷 TMDB 이미지 경로. 없으면 빈 배열
};

// 볼 수 있는 곳 (C3: OTT 이름 + 로고 + 보러 가기)
export type Provider = {
  id: OttId;
  name: string;                // OTT 이름 (TMDB 표기)
  logo_path: string;           // TMDB 로고 이미지 경로
  url: string;                 // 보러 가기 주소. 서버가 정해진 OTT 주소 형식 안에서만 만듦
  link_type: 'play' | 'search' | 'detail' | 'tmdb'; // GA ott_click의 link_type
  is_my_ott: boolean;
};

// ── v0 추천 응답 ──────────────────────────────────────────
export type RecommendSuccessV0 = {
  ok: true;
  crisis?: false;
  recommendation_id: string;
  emotion: EmotionId;          // AI가 짐작한 감정 (GA용)
  message: string;             // 말 걸기 (AI 문장)
  movie: Movie & {
    reason: string;            // 추천 이유 (AI 문장)
    providers: Provider[];
  };
  meta: {                      // 서버만 아는 값. 화면이 GA로 그대로 보냄 (E1)
    latency_ms: number;
    cold_start: boolean;
    on_my_ott: boolean;
  };
};

// 위기 표현일 때: 영화 정보 없이 이것만 보냄. 화면은 바로 상담 안내(109) 화면으로 감 (D4 v0)
export type CrisisResponse = { ok: true; crisis: true };

export type RecommendResponseV0 = RecommendSuccessV0 | CrisisResponse | ErrorResponse;

// ── 서버 깨우기: GET /api/warm ────────────────────────────
// 첫 화면이 열릴 때 1번 부름. 응답은 기다리지 않아도 됨.
export type WarmResponse = { ok: true };

// ── GA 이벤트 이름 (E2, 설계 문서 Tracking 표 기준. 서영 초안 확정 시 맞춤) ──
export const GA_EVENTS = [
  'ott_select',
  'input_start',
  'chip_click',
  'recommend_request',
  'direction_shown',
  'direction_select',
  'emotion_retry',
  'recommend_success',
  'recommend_error',
  'result_view',
  'candidates_expand',
  'ott_click',
  'feedback_like',
  'feedback_dislike',
  'retry_click',
  'watched_click',
  'review_prompt_shown',
  'review_submit',
  // crisis_shown은 일부러 뺌: 위기 안내는 GA로 보내지 않고 서버가 날짜별 횟수만 센다 (설계 문서 1.10.2)
] as const;
export type GaEvent = (typeof GA_EVENTS)[number];
