// 화면에 보이는 문구를 모아 두는 곳. 화면 코드는 문구를 직접 쓰지 않고 여기서 가져온다.
// ⚠️ 지금 들어 있는 문구는 모두 임시(더미)예요. 민주가 홈 화면을 만들면서 v1 시안(prototype)의 문구로 자리만 채워 둔 것이라,
//    태오님이 확정 문구로 바꿔 주세요. 키 이름(왼쪽)은 화면 코드가 쓰고 있으니 그대로 두고 값(오른쪽)만 바꾸면 돼요.
import type { ApiError, DirectionId, EmotionId, OttId } from "@/types/api";

// ── 화면 문구 (태오) ─────────────────────────────────────────

export const copy = {
  logoLabel: "FEELM 처음으로",

  // 네비게이션 바와 탭 화면 (임시 문구. v1 시안에서 가져옴)
  nav: {
    bottomLabel: "하단 메뉴",
    sideLabel: "메뉴",
    tabs: { home: "홈", rank: "랭킹", theme: "테마", saved: "찜", me: "내 정보" },
    savedDot: "찜한 영화 있음",
    sampleNote: "화면 구성을 보여 주는 예시 목록이에요.",
  },
  ranking: {
    label: "랭킹",
    title: "평점이 높은 순서예요",
    guide: "TMDB 평점으로 순위를 매겼어요. 옆으로 밀어서 살펴보세요.",
    railLabel: (count: number) => `평점 순위 ${count}편. 옆으로 밀어 보세요`,
    cardLabel: (rank: number, title: string, rating: string) => `${rank}위 ${title}, 평점 ${rating}`,
    dotLabel: (rank: number) => `${rank}위 보기`,
    prev: "이전 순위",
    next: "다음 순위",
  },
  theme: {
    title: "테마별 영화",
    pickLabel: "테마 선택",
  },
  saved: {
    title: "찜한 영화",
    guide: "마음에 든 영화를 모아 두는 곳이에요.",
    count: (count: number) => `${count}편을 담아 두었어요. 최근에 담은 순서로 보여요.`,
    loading: "불러오는 중",
    emptyTitle: "아직 찜한 영화가 없어요",
    emptyGuide: "영화 카드에서 하트를 누르면 여기에 카드로 쌓여요.",
    browse: "테마별 영화 보러 가기",
    toggle: "찜하기",
  },
  profile: {
    title: "내 정보",
    guest: "게스트",
    guestGuide: "로그인 없이 이 브라우저에 기록을 저장해요",
    saved: "찜한 영화",
    savedCount: (count: number) => `${count}편`,
    theme: "테마별 영화",
    themeCount: (count: number) => `${count}가지 테마`,
  },

  // 첫 화면(입력)
  input: {
    title: "오늘 어떤 하루였어요?\n딱 한 편만 골라 드릴게요.",
    guide: "지금 마음을 한 줄로 적거나, 아래에서 골라 주세요.",
    chipsLabel: "예시",
    label: "지금 마음을 한 줄로 적어 주세요",
    placeholder: "예) 오늘 회사에서 혼나서 너무 지쳤어요",
    submit: "보내기",
    privacy: "입력한 문장은 추천을 위해 AI(OpenAI)로 보내지고, 우리 서버에는 저장하지 않아요.",
  },

  // 예시 칩. id는 서버·GA로 보내는 값이라 바꾸지 않는다 (문구만 바꾼다)
  chips: [
    { id: "chip_1", label: "너무 지쳤어요" },
    { id: "chip_2", label: "기분 최고예요" },
    { id: "chip_3", label: "아무 생각 하기 싫어요" },
    { id: "chip_4", label: "울고 싶어요" },
    { id: "chip_5", label: "가볍게 볼 거예요" },
  ],

  // 내 OTT 고르기 (입력창 위의 한 줄)
  ott: {
    question: "어디서 보세요?",
    any: "상관없어요",
    done: "다 골랐어요",
    mine: "내 OTT",
    edit: "내 OTT 바꾸기",
    names: {
      netflix: "넷플릭스",
      tving: "티빙",
      coupang: "쿠팡플레이",
      disney: "디즈니+",
      wavve: "웨이브",
      watcha: "왓챠",
    } satisfies Record<OttId, string>,
  },

  // 보낸 뒤: 읽는 중 · 결과 · 오류
  reading: {
    status: "이야기를 다시 읽고 있어요…",
    finding: "어울리는 영화를 찾고 있어요…", // 방향을 고른 뒤 추천을 기다릴 때 (임시 문구)
    slow: "조금만 더 고민할게요",
  },
  // 서비스 의견 남기기 팝업 (시안 2026-11-26). 제목·설명·질문은 서영님의 구글폼과 같은 문구
  opinion: {
    title: "FEELM은 어떠셨나요? 🎬",
    desc: "더 좋은 영화 추천 경험을 만들 수 있도록 여러분의 솔직한 이야기를 들려주세요.",
    scaleLabel: "FEELM의 영화 추천은 만족스러우셨나요?",
    scale: ["아쉬웠어요", "조금 아쉬웠어요", "보통이에요", "좋았어요", "너무 좋았어요"], // 이모지 5단계의 설명 (화면 읽기 프로그램용)
    low: "아쉬웠어요",
    high: "너무 좋았어요",
    placeholder: "좋았던 점이나 아쉬웠던 점을 자유롭게 남겨주세요.",
    privacy: "이름·연락처 같은 개인정보는 적지 말아 주세요.",
    submit: "의견 보내기",
    sending: "보내는 중…",
    note: "보내주신 의견은 서비스 개선에 활용되며, 개별 답변은 제공되지 않습니다.",
    done: "소중한 의견 감사합니다!\n더 좋은 영화 추천 경험으로 보답할게요.",
    failed: "의견을 보내지 못했어요.",
    openForm: "구글폼에서 남기기",
    close: "닫기",
  },
  // 감정을 못 읽었을 때 직접 고르는 화면 (임시 문구. 시안이 없어서 민주가 채워 둠)
  emotionPick: {
    title: "지금 마음을 한 번만 골라 주실래요?",
    guide: "가장 가까운 걸 고르면 거기서부터 골라 드릴게요.",
    labels: {
      sad: "슬퍼요",
      tired: "지쳤어요",
      anxious: "불안해요",
      angry: "화가 나요",
      lonely: "외로워요",
      listless: "축 처져요",
      excited: "설레요",
      happy: "기뻐요",
    } satisfies Record<EmotionId, string>,
    back: "다시 적을게요",
  },
  // 감정 방향 한 번 묻기 (임시 문구. v1 시안에서 가져옴)
  direction: {
    lead: "지금 마음이", // 뒤에 feel이 붙는다: "지금 마음이 지쳐 있군요"
    feel: {
      sad: "슬프군요",
      tired: "지쳐 있군요",
      anxious: "불안하군요",
      angry: "화가 나 있군요",
      lonely: "외롭군요",
      listless: "축 처져 있군요",
      excited: "설레는군요",
      happy: "기쁘군요",
    } satisfies Record<EmotionId, string>,
    question: "지금은 어떤 영화가 필요하세요?",
    // 방향 칩 문구. 같은 방향 ID라도 감정에 따라 문구가 다를 수 있다 (예: comfort)
    labels: {
      sad: { cry: "실컷 울고 싶어요", comfort: "위로받고 싶어요", shift: "기분을 바꾸고 싶어요", stay: "이 기분 그대로 있고 싶어요" },
      tired: { rest: "아무 생각 없이 쉬고 싶어요", energy: "힘을 얻고 싶어요", laugh: "웃고 싶어요" },
      anxious: { comfort: "마음을 가라앉히고 싶어요", thrill: "다른 데 푹 빠지고 싶어요", energy: "힘을 얻고 싶어요" },
      angry: { vent: "속 시원해지고 싶어요", laugh: "웃고 싶어요", comfort: "마음을 가라앉히고 싶어요" },
      lonely: { comfort: "위로받고 싶어요", cry: "실컷 울고 싶어요", laugh: "웃고 싶어요", stay: "이 기분 그대로 있고 싶어요" },
      listless: { rest: "아무 생각 없이 쉬고 싶어요", energy: "힘을 얻고 싶어요", thrill: "다른 데 푹 빠지고 싶어요" },
      excited: { stay: "이 기분 그대로 있고 싶어요", thrill: "더 두근거리고 싶어요", laugh: "웃고 싶어요" },
      happy: { thrill: "신나게 즐기고 싶어요", laugh: "웃고 싶어요", think: "여운을 느끼고 싶어요" },
    } satisfies Record<EmotionId, Partial<Record<DirectionId, string>>>,
    skip: "그냥 골라 주세요",
    notThis: "이 감정이 아니에요",
  },
  // 고르는 과정 연출 (임시 문구. v1 시안에서 가져옴)
  picking: {
    comparing: (count: number) => `후보 ${count}편을 비교하고 있어요…`,
    chosen: "한 편 골랐어요",
  },
  result: {
    picked: "하나 골랐어요",
    again: "처음으로",
    // 결과 화면 (임시 문구. v1 시안에서 가져옴)
    poster: "포스터", // 포스터 이미지 설명: "기생충 포스터"
    adultBadge: "19", // 청소년관람불가 영화의 제목 옆 배지
    adultLabel: "청소년 관람불가",
    ratingSource: "TMDB", // 평점 줄: "★ 8.5 TMDB 1.8만 명"
    tenThousand: "만",
    votesUnit: "명",
    runtimeUnit: "분",
    reason: "고른 이유",
    overview: "줄거리",
    yearSuffix: "년 개봉",
    retry: "다른 영화 추천", // 같은 감정·방향으로 다시 추천받는다 (GA retry_click)
    opinion: "서비스 의견 남기기", // 누르면 아래 opinion 팝업이 열린다
    considered: "다른 후보도 고민했어요",
    feedback: {
      label: "이번 영화 추천은 어떠셨나요?",
      like: "추천 만족해요", // 좋아요 (GA feedback_like)
      dislike: "이 영화 제외하기", // 싫어요 (GA feedback_dislike)
      thanks: "알려 주셔서 고마워요",
    },
    watch: {
      label: "지금 볼 수 있는 곳",
      count: "곳",
      go: "에서 보러 가기", // 앞에 OTT 이름이 붙는다: "넷플릭스에서 보러 가기"
      newTab: "새 창",
      source: "JustWatch 제공",
    },
    tmdb: "영화 정보와 포스터는 TMDB에서 가져와요.",
    tmdbNotice: "This product uses the TMDB API but is not endorsed or certified by TMDB.",
  },
  error: {
    retry: "다시 시도",
    back: "처음으로",
    // 오류 코드별 문구. network는 서버 응답을 못 받았을 때(연결 끊김·20초 초과) 화면이 쓰는 값
    messages: {
      invalid_input: "지금 마음을 한 줄로 다시 적어 주세요.",
      rate_limited: "잠깐 쉬었다가 다시 해 주세요.",
      daily_cap: "오늘은 추천을 쉬어요.\n내일 다시 만나요.",
      budget_exhausted: "오늘은 추천을 쉬어요.\n내일 다시 만나요.",
      timeout: "지금 조금 느려요.\n다시 해 볼까요?",
      ai_invalid: "고르다가 길을 잃었어요.\n다시 해 볼까요?",
      no_provider: "지금은 볼 수 있는 곳이 없어요.",
      network: "추천을 불러오지 못했어요.\n다시 해 볼까요?",
    } satisfies Record<ApiError | "network", string>,
  },

  // 위기 표현 안내 (시안 문구. 109 운영 시간·비용은 공식 안내 확인 뒤에 넣는다)
  crisis: {
    title: "오늘 마음이 많이 무거웠나 봐요.",
    body: "영화보다 먼저, 이야기를 들어 줄 곳을 알려 드리고 싶어요. 자살예방 상담전화 109예요.",
    call: "109에 전화하기",
    pcHint: "휴대폰으로 109를 누르면 연결돼요.",
    next: "영화 추천 계속 볼게요",
  },
} as const;

// ── 소개 문구 (서영) ─────────────────────────────────────────
// 첫 화면 소개·검색 노출 문구는 서영님이 여기에 추가해요.
