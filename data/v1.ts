// PRD(docs/designs/feelm-v1.md v1.8) 흐름을 보여 주는 시안용 데이터.
// 추천 API와 연결하지 않았다. 영화·포스터·평점·볼 수 있는 곳은 미리 뽑아 둔 값(v1-movies.ts, TMDB 기준)이고 실시간이 아니다.

import { LINEUPS } from "./v1-movies";

export const INPUT_MAX = 300;

// 화면 1의 예시 칩 (PRD 예시를 ~요체로 바꾼 것). 누르면 입력창에 채워지고 바로 보내진다.
export const EXAMPLE_CHIPS = ["너무 지쳤어요", "기분 최고예요", "아무 생각 하기 싫어요", "울고 싶어요", "가볍게 볼 거예요"];

export type Emotion = {
  id: string;
  /** "지금 마음이 ○○"에 들어가는 말 (방향 질문 화면) */
  feel: string;
  /** "지금 마음이 ○○ … 영화를 골랐어요"에 들어가는 말 (결과 화면) */
  seems: string;
  /** 사용자 문장에서 이 감정으로 읽는 단어들 (밑줄을 긋는다) */
  words: string[];
  /** 감정마다 미리 정해 둔 방향 칩 (PRD 화면 1-2) */
  directions: string[];
  /** "그냥 골라 주세요"일 때 쓰는 기본 방향 */
  fallback: string;
};

// 방향의 종류. 방향 칩 문구는 감정마다 다르고 앞으로도 바뀌지만, 사용자가 원하는 것은 이 열 가지 중 하나로 묶인다.
// 표정 아이콘은 문구가 아니라 이 종류에 붙는다(FaceIcon). 새 방향 문구를 넣을 때는 DIRECTION_KIND에 종류만 정해 주면 된다.
export type DirectionKind =
  | "cry" // 실컷 울기
  | "comfort" // 위로받기
  | "shift" // 기분 전환
  | "stay" // 이 기분 그대로 있기
  | "rest" // 아무 생각 없이 쉬기
  | "energy" // 힘 얻기
  | "laugh" // 웃기
  | "thrill" // 짜릿함·몰입
  | "vent" // 속 풀기
  | "think"; // 생각·여운

export const DIRECTION_KIND: Record<string, DirectionKind> = {
  "실컷 울고 싶어요": "cry",
  "위로받고 싶어요": "comfort",
  "마음을 가라앉히고 싶어요": "comfort",
  "기분을 바꾸고 싶어요": "shift",
  "이 기분 그대로 있고 싶어요": "stay",
  "아무 생각 없이 쉬고 싶어요": "rest",
  "힘을 얻고 싶어요": "energy",
  "웃고 싶어요": "laugh",
  "다른 데 푹 빠지고 싶어요": "thrill",
  "더 두근거리고 싶어요": "thrill",
  "신나게 즐기고 싶어요": "thrill",
  "속 시원해지고 싶어요": "vent",
  "여운을 느끼고 싶어요": "think",
};

// 감정 8개와 감정별 방향 칩 초안(2026-11-25, 태오). 확정은 11/26에 우현과 한다.
// 같은 뜻의 방향은 감정이 달라도 같은 문구를 쓴다(GA에서 방향별로 합쳐 세고, 표정 아이콘도 그대로 맞는다).
// 한 감정 안에서는 표정이 겹치지 않는다. fallback은 "그냥 골라 주세요"일 때 쓰는 기본 방향이다.
// 방향 문구는 "~고 싶어요"로 끝낸다. 결과 화면이 이 끝을 "~기 좋은 영화"로 바꿔서 말을 건다.
export const EMOTIONS: Emotion[] = [
  {
    id: "sad",
    feel: "슬프군요",
    seems: "슬퍼 보여서",
    words: ["울고 싶", "슬프", "슬퍼", "눈물", "우울"],
    directions: ["실컷 울고 싶어요", "위로받고 싶어요", "기분을 바꾸고 싶어요", "이 기분 그대로 있고 싶어요"],
    fallback: "위로받고 싶어요",
  },
  {
    id: "tired",
    feel: "지쳐 있군요",
    seems: "지쳐 보여서",
    words: ["지쳤", "지친", "지쳐", "피곤", "힘들", "혼나"],
    directions: ["아무 생각 없이 쉬고 싶어요", "힘을 얻고 싶어요", "웃고 싶어요"],
    fallback: "아무 생각 없이 쉬고 싶어요",
  },
  {
    id: "anxious",
    feel: "불안하군요",
    seems: "불안해 보여서",
    words: ["불안", "걱정", "초조", "떨려", "무서"],
    directions: ["마음을 가라앉히고 싶어요", "다른 데 푹 빠지고 싶어요", "힘을 얻고 싶어요"],
    fallback: "마음을 가라앉히고 싶어요",
  },
  {
    id: "angry",
    feel: "화가 나 있군요",
    seems: "화가 나 보여서",
    words: ["화나", "화났", "화가 나", "짜증", "열받"],
    directions: ["속 시원해지고 싶어요", "웃고 싶어요", "마음을 가라앉히고 싶어요"],
    fallback: "속 시원해지고 싶어요",
  },
  {
    id: "lonely",
    feel: "외롭군요",
    seems: "외로워 보여서",
    words: ["외로", "외롭", "쓸쓸", "혼자"],
    directions: ["위로받고 싶어요", "실컷 울고 싶어요", "웃고 싶어요", "이 기분 그대로 있고 싶어요"],
    fallback: "위로받고 싶어요",
  },
  {
    id: "listless",
    feel: "축 처져 있군요",
    seems: "기운이 없어 보여서",
    words: ["무기력", "의욕", "귀찮", "기운이 없", "하기 싫"],
    directions: ["아무 생각 없이 쉬고 싶어요", "힘을 얻고 싶어요", "다른 데 푹 빠지고 싶어요"],
    fallback: "아무 생각 없이 쉬고 싶어요",
  },
  {
    id: "excited",
    feel: "설레는군요",
    seems: "설레 보여서",
    words: ["설레", "설렘", "두근"],
    directions: ["이 기분 그대로 있고 싶어요", "더 두근거리고 싶어요", "웃고 싶어요"],
    fallback: "이 기분 그대로 있고 싶어요",
  },
  {
    id: "happy",
    feel: "기쁘군요",
    seems: "기뻐 보여서",
    words: ["최고", "기분 좋", "신나", "행복", "기뻐", "기쁘"],
    directions: ["신나게 즐기고 싶어요", "웃고 싶어요", "여운을 느끼고 싶어요"],
    fallback: "신나게 즐기고 싶어요",
  },
];

// 문장에서 감정을 못 읽었을 때(2026-11-30 태오). 감정을 되묻지 않고 방향 칩을 바로 보여 준다.
// 예전에는 못 읽으면 말없이 "지침"으로 처리해서, "가볍게 볼 거예요"에도 "지금 마음이 지쳐 있군요"가 나왔다.
// 칩은 어느 감정에도 통하는 네 가지이고, 문구는 감정별 방향 칩과 같은 말을 쓴다(메인 content/copy.ts와도 같다).
// feel이 비어 있어서 "지금 마음이 ○○" 줄은 나오지 않고 질문만 나온다.
export const UNKNOWN_EMOTION: Emotion = {
  id: "unknown",
  feel: "",
  seems: "",
  words: [],
  directions: ["아무 생각 없이 쉬고 싶어요", "웃고 싶어요", "다른 데 푹 빠지고 싶어요", "힘을 얻고 싶어요"],
  fallback: "아무 생각 없이 쉬고 싶어요",
};

// 감정을 못 읽었을 때 방향별로 빌려 쓰는 영화 묶음. 시안은 감정×방향으로 미리 뽑아 둔 묶음만 있어서 가장 가까운 것을 쓴다.
// 실제 서비스에서는 서버가 감정 없이 방향만으로 고른다(types/api.ts를 바꿔야 한다. 동훈·민주 확인 필요).
const UNKNOWN_LINEUP: Partial<Record<DirectionKind, string>> = {
  rest: "tired/rest",
  laugh: "tired/laugh",
  thrill: "listless/thrill",
  energy: "tired/energy",
};

// 추천이 잘 안 됐을 때 보여 주는 안내 문장과 버튼 글자.
// 2026-11-27: 배포 사이트(feelm-movie.vercel.app)의 서버 오류 코드와 문구에 맞췄다. 키 이름이 곧 서버 오류 코드다.
//   (too_long만 서버 코드가 아니라 화면에서 300자를 다 채웠을 때 띄우는 안내다)
//   빈 입력은 오류를 띄우지 않고 보내기 버튼을 잠가 둔다(배포 사이트와 같다).
// 입력창 아래 안내는 글자만 빨간색(--color-danger #dc2626)으로 보여 준다. 입력창 테두리는 그대로 둔다.
// 어디에 뜨는지: 입력창 아래(invalid_input · too_long · rate_limited · daily_cap), 고르는 과정 자리(timeout · ai_invalid · network), 결과의 볼 수 있는 곳 자리(no_provider)
export const ERRORS = {
  invalid_input: { message: "지금 마음을 한 줄로 다시 적어 주세요.", button: null },
  too_long: { message: "조금 길어요. 300자 안으로 줄여 주세요.", button: null },
  rate_limited: { message: "잠깐 쉬었다가 다시 해 주세요.", button: null },
  daily_cap: { message: "오늘은 추천을 쉬어요.\n내일 다시 만나요.", button: null },
  timeout: { message: "지금 조금 느려요.\n다시 해 볼까요?", button: "다시 시도" },
  ai_invalid: { message: "고르다가 길을 잃었어요.\n다시 해 볼까요?", button: "다시 시도" },
  network: { message: "추천을 불러오지 못했어요.\n다시 해 볼까요?", button: "다시 시도" },
  no_provider: { message: "지금은 볼 수 있는 곳이 없어요.", button: "다른 영화 추천" },
} as const;
// "다른 영화 추천"을 거듭 눌러 이 감정·방향으로 보여 줄 영화를 다 보여 줬을 때의 안내(2026-11-27, 태오).
// 서버 오류가 아니라서 ERRORS에 넣지 않았다. 뜨는 곳은 고르는 과정 자리이고, 앞에서 본 영화를 다시 꺼내지 않는다.
// 입력창 아래 개인정보 안내 (2026-11-30 동훈 요청, 태오가 서비스 말투로 다듬음).
// 한 줄에는 "내 글이 남나?"만 두고, 어디로 가는지는 ⓘ 말풍선에 둔다.
// 넣기 전 확인 필요(동훈): Google 쪽도 학습에 쓰이지 않는지, 30일이 두 회사 모두에 맞는지, 서버 로그에도 문장이 남지 않는지
export const PRIVACY = {
  line: "적어 주신 문장은 추천에만 쓰고, 우리 서버에는 남기지 않아요.",
  tip: "문장은 영화를 고르기 위해 AI(OpenAI·Google)에 전달돼요. AI 학습에는 쓰이지 않고, 길어도 30일 안에 지워져요.",
  label: "문장이 어떻게 쓰이는지",
};

// 결과 화면 "다른 후보도 고민했어요"에서 후보를 눌러 그 영화로 바꿀 때 쓰는 문구 (2026-11-30 태오).
// 기본은 여전히 딱 1편이고, 뺀 이유를 읽다가 더 끌리는 영화가 있는 사람만 한 번 더 눌러 바꾼다.
export const CONSIDERED = {
  swap: "이 영화로 볼게요",
  /** 바꾼 뒤, 처음에 추천했던 영화 옆에 붙는 말 (뺀 이유 자리) */
  first: "처음에 골라 드린 영화예요.",
  notMine: "내 OTT에는 없어요",
  /** 볼 곳이 없어 고를 수 없는 후보. "이 영화로 볼게요" 버튼 자리에 나온다 */
  nowhere: "지금은 볼 수 있는 곳이 없어요",
};
// 비교 시안 "질문 하나짜리 첫 화면"(/v1/first)의 문구 (2026-11-30 태오).
// 왜 묻는지를 한 줄로 알려 준다. 아직 서비스를 써 보기 전이라 이유가 없으면 그냥 넘기기 쉽다
export const FIRST_ASK = {
  title: "어디서 보세요?",
  guide: "고른 곳에 있는 영화로 찾아 드려요.\n여러 곳을 골라도 돼요.",
  done: "다 골랐어요",
  skip: "상관없어요",
  later: "나중에 언제든 바꿀 수 있어요.",
};
// 입력창 안에서 돌아가며 보이는 예시 문장(2026-11-30 태오 요청, 문장은 Claude가 쓴 초안).
// 감정이 겹치지 않게 골랐다: 지침 · 무기력 · 설렘/기쁨 · 화남 · 외로움 · 불안 · 슬픔.
// 말투는 예시 칩·안내와 같은 "~해요"체. 폰(360px)에서도 한 줄에 들어가게 띄어쓰기 포함 18자 안으로 쓴다
export const INPUT_HINTS = [
  "오늘 회사에서 혼나서 너무 지쳤어요",
  "아무것도 하기 싫은 일요일 밤이에요",
  "좋은 일이 있어서 들뜬 기분이에요",
  "친구랑 다투고 마음이 복잡해요",
  "혼자 있는 저녁이 조금 쓸쓸해요",
  "내일 발표라 자꾸 불안해요",
  "그냥 실컷 울고 싶은 날이에요",
];
export const NO_MORE = {
  message: "이 마음에 맞는 영화는\n다 보여 드렸어요.",
  button: "다른 마음으로 찾기",
  back: "방금 영화 다시 보기",
};

export type ErrorKind = keyof typeof ERRORS;
export type InputErrorKind = "invalid_input" | "too_long" | "rate_limited" | "daily_cap";
export type FailKind = "timeout" | "ai_invalid" | "network";

// 상태 화면 모음(/states)에서 쓰는 목록: 어떤 상황인지와 어디에 뜨는지
export const ERROR_STATES: { kind: ErrorKind; when: string; where: string }[] = [
  { kind: "invalid_input", when: "서버가 읽을 수 없는 글을 보냈을 때", where: "입력창 아래" },
  { kind: "too_long", when: "300자를 다 채웠을 때", where: "입력창 아래 + 글자 수" },
  { kind: "rate_limited", when: "너무 자주 눌렀을 때", where: "입력창 아래" },
  { kind: "daily_cap", when: "오늘 추천 횟수를 다 썼을 때", where: "입력창 아래, 입력과 예시 칩이 잠김" },
  { kind: "timeout", when: "서버가 느릴 때", where: "고르는 과정 자리" },
  { kind: "ai_invalid", when: "AI가 추천을 제대로 못 만들었을 때", where: "고르는 과정 자리" },
  { kind: "network", when: "연결이 끊겨 추천을 못 불러왔을 때", where: "고르는 과정 자리" },
  { kind: "no_provider", when: "볼 수 있는 OTT가 없을 때", where: "결과 화면의 볼 수 있는 곳 자리" },
];

// 첫 화면의 "내 OTT". 배포 사이트와 같은 여섯 곳·같은 순서다. 고르지 않으면 "상관없어요"
export const MY_OTT_CHOICES = ["netflix", "tving", "coupang", "disney", "wavve", "watcha"] as const;

// 결과 화면 맨 위의 말 걸기. 실제로는 AI가 영화마다 새로 쓰는 문장이라, 시안에서는 방향 종류마다 예시 한 줄을 둔다
export const RESULT_INTRO: Record<DirectionKind, string> = {
  cry: "오늘은 참지 않고 실컷 울 수 있는 영화로 골라 봤어요.",
  comfort: "오늘은 조용히 마음을 다독여 주는 영화로 골라 봤어요.",
  shift: "오늘은 기분을 조금 바꿔 줄 수 있는 영화로 골라 봤어요.",
  stay: "오늘의 이 기분을 그대로 이어 갈 수 있는 영화로 골라 봤어요.",
  rest: "오늘은 이야기를 따라가느라 애쓰지 않아도 되는 영화로 골라 봤어요.",
  energy: "다시 움직일 힘을 조금 얻을 수 있는 영화로 골라 봤어요.",
  laugh: "오늘은 가볍게 웃을 수 있는 영화로 골라 봤어요.",
  thrill: "다른 생각이 끼어들 틈 없이 빠져드는 영화로 골라 봤어요.",
  vent: "보고 나면 속이 시원해지는 영화로 골라 봤어요.",
  think: "다 보고 나서도 한참 여운이 남는 영화로 골라 봤어요.",
};

// 힘든 마음이 느껴지는 글(위기 표현)일 때 영화보다 먼저 보여 주는 안내. PRD "위기 표현 처리".
// 문구 방향(2026-11-25, 우현과 논의): 상태를 단정하지 않고, 지시하지 않고, 짧게. 안내하는 곳은 109 하나.
// 두 번째 버튼은 "영화 추천 계속 볼게요"로 먼저 잡았다(사용자 입으로 "괜찮아요"라고 말하게 하지 않는다).
// 109의 운영 시간·비용은 공식 안내를 확인한 뒤에 넣는다.
// PRD 1.10.4(11/27 PO 결정): 109는 번호만 안내한다. 폰·PC 모두 전화 걸기 버튼을 두지 않는다.
// 그래서 번호는 본문 문장이 아니라 아래 번호 안내 칸(lineName + lineNumber)에 크게 보여 준다.
export const CRISIS = {
  title: "오늘 마음이 많이 무거웠나 봐요.",
  body: "영화보다 먼저, 이야기를 들어 줄 곳을 알려 드리고 싶어요.",
  lineName: "자살예방 상담전화",
  lineNumber: "109",
  next: "영화 추천 계속 볼게요",
};

// 시안에서는 문장 속 단어로 흉내만 낸다. 실제로는 서버의 AI가 crisis 여부를 돌려준다
const CRISIS_WORDS = ["죽고 싶", "죽고싶", "사라지고 싶", "자살", "자해", "살기 싫"];
export function isCrisis(text: string) {
  return CRISIS_WORDS.some((w) => text.includes(w));
}

// 예시 데이터라 어떤 문장이든 읽지 못하면 '지침'으로 본다
export function readEmotion(text: string): { emotion: Emotion; keywords: string[]; guess: string | null } {
  // 맞는 낱말이 없으면 감정을 정하지 않는다(UNKNOWN_EMOTION). 방향 칩만 보여 주고 고르게 한다
  const emotion = EMOTIONS.find((e) => e.words.some((w) => text.includes(w))) ?? UNKNOWN_EMOTION;
  const keywords = emotion.words.filter((w) => text.includes(w));
  // 문장에 방향이 드러나 있으면 그 칩을 미리 강조한다
  const guess = text.includes("울고 싶") ? "실컷 울고 싶어요" : text.includes("아무 생각") ? "아무 생각 없이 쉬고 싶어요" : null;
  return { emotion, keywords, guess };
}

// 볼 수 있는 곳에 쓰는 OTT. 로고는 모두 밝은 바탕용이라 흰 칩 위에 올린다.
// 어떤 영화가 어디에 있는지는 화면 구성을 보여 주기 위한 예시다 (실제 제공 여부는 확인하지 않았다).
export const OTTS = {
  // logoW: 76×40 흰 칩 안에서 로고가 차지하는 폭(px). Figma "Logos (OTT)"에서 태오가 맞춘 비율이고, 높이는 그림 비율대로 따라온다
  netflix: { name: "넷플릭스", logo: "/images/ott/netflix.svg", logoW: 52 },
  tving: { name: "티빙", logo: "/images/ott/tving.svg", logoW: 52 },
  watcha: { name: "왓챠", logo: "/images/ott/watcha.svg", logoW: 52 },
  disney: { name: "디즈니+", logo: "/images/ott/disney-plus.svg", logoW: 48 },
  apple: { name: "Apple TV+", logo: "/images/ott/apple-tv-plus.svg", logoW: 48 },
  coupang: { name: "쿠팡플레이", logo: "/images/ott/coupang-play.png", logoW: 58 },
  // 웨이브: seeklogo의 PNG(600×600)에서 흰 바탕을 투명하게 하고 그림 범위(540×142)만 잘랐다. SVG는 seeklogo에서 로그인해야 받을 수 있어 PNG로 먼저 쓴다
  wavve: { name: "웨이브", logo: "/images/ott/wavve.png", logoW: 52 },
} as const;

export type OttId = keyof typeof OTTS;

export type Candidate = {
  id: string;
  titleKo: string;
  year: string;
  genre: string;
  runtime: number; // 분
  /** 카드에 올라가는 두 줄 소개 */
  lines: [string, string];
  cover: string;
  tint: string; // 포스터 아래로 번지는 바탕색 (r g b)
  linkBg: string;
  /** 이 영화가 뽑혔을 때 쓰는 추천 이유 */
  pickReason: string;
  /** 이 영화를 뺐을 때 쓰는 이유 (과정 연출의 카드 아래, 결과의 '고민했던 후보') */
  skipReason: string;
  overview: string;
  /** 평가 수가 적으면(100명 미만) 평점을 숨긴다. 그때는 비워 둔다 */
  rating?: { votes: string; score: string };
  /** 리뷰가 없으면 비워 두고, 화면에서는 칸을 숨긴다 */
  review?: string;
  /** 볼 수 있는 OTT(구독형). 앞에 있는 것이 먼저 보인다 */
  otts: OttId[];
};

// 감정과 방향에 맞는 후보 묶음들. 한 묶음은 다섯 편이고 맨 앞이 추천, 나머지 넷이 뺀 후보다.
// 묶음끼리 영화가 겹치지 않아서, "다른 영화 추천"으로 다음 묶음을 쓰면 앞에서 후보였던 영화가 다시 나오지 않는다.
// 무비 프로젝트(movie_film)에서 모아 둔 영화에 감정×방향 검색 문장을 돌려 미리 뽑아 둔 결과다(v1-movies.ts).
// 문장이 달라도 감정과 방향이 같으면 같은 묶음이 나온다. 문장별로 다시 고르는 일은 실제 서버가 한다.
export function candidatesFor(emotionId: string, direction: string): Candidate[][] {
  const kind = DIRECTION_KIND[direction];
  const key = emotionId === UNKNOWN_EMOTION.id ? UNKNOWN_LINEUP[kind] : `${emotionId}/${kind}`;
  return (key && LINEUPS[key]) || LINEUPS["tired/rest"];
}

// 랭킹 화면에서 쓰는 기본 목록(지침 + 쉬기의 첫 묶음)
export const CANDIDATES: Candidate[] = LINEUPS["tired/rest"][0];

// 무비 프로젝트의 영화를 넣기 전에 쓰던 예시 다섯 편. 포스터는 /images/drafts 에 있다. 지금은 화면에서 쓰지 않는다
export const DRAFT_CANDIDATES: Candidate[] = [
  {
    id: "little-forest",
    titleKo: "리틀 포레스트",
    year: "2018",
    genre: "드라마",
    runtime: 103,
    lines: ["계절마다 차려지는 한 끼의 위로.", "잠시 쉬어 가도 괜찮다고 말해 줘요."],
    cover: "/images/drafts/cover-little-forest.png",
    tint: "52 66 37",
    linkBg: "rgb(18 23 13 / 0.45)",
    pickReason: "큰 사건 없이 밥 짓고 계절이 바뀌는 걸 보기만 하면 돼서 머리를 비우고 쉬기 좋아요.",
    skipReason: "조용히 쉬기엔 좋지만, 오늘은 조금 더 기운이 나는 쪽을 골랐어요.",
    overview: "뭐 하나 뜻대로 되지 않던 혜원은 도시를 떠나 고향 집으로 돌아온다. 직접 키운 작물로 한 끼 한 끼를 지어 먹으며 사계절을 보낸다.",
    rating: { votes: "1.2만", score: "7.8" },
    review: "아무 일도 일어나지 않는데, 보고 나면 이상하게 배가 고프고 마음이 편해져요.",
    otts: ["netflix", "tving", "watcha"],
  },
  {
    id: "inside-out",
    titleKo: "인사이드 아웃",
    year: "2015",
    genre: "애니메이션",
    runtime: 95,
    lines: ["기쁨도 슬픔도 모두 소중한 마음.", "내 안의 감정들을 다정하게 만나 봐요."],
    cover: "/images/drafts/cover-inside-out.png",
    tint: "35 24 85",
    linkBg: "rgb(12 8 30 / 0.45)",
    pickReason: "지친 마음도 괜찮다고 다정하게 말해 주는 영화라서 골랐어요.",
    skipReason: "좋은 영화지만, 지금은 감정을 들여다볼 힘도 없어 보여서 뺐어요.",
    overview: "열한 살 라일리의 머릿속 감정 본부에서 기쁨과 슬픔이 길을 잃고, 다시 돌아가기 위한 여정을 떠난다.",
    rating: { votes: "2.1만", score: "7.9" },
    review: "슬픔이 왜 필요한지 알려 주는, 어른에게 더 와닿는 애니메이션이에요.",
    otts: ["disney"],
  },
  {
    id: "dont-look-up",
    titleKo: "돈 룩 업",
    year: "2021",
    genre: "코미디",
    runtime: 138,
    lines: ["지구의 위기 앞에서도 엇갈리는 시선.", "웃고 나면 더 서늘해지는 풍자예요."],
    cover: "/images/drafts/cover-dont-look-up.png",
    tint: "83 59 39",
    linkBg: "rgb(29 21 14 / 0.45)",
    pickReason: "답답한 하루를 시원하게 비틀어 주는 영화라서 골랐어요.",
    skipReason: "웃기긴 한데 2시간이 넘고, 보고 나면 더 피곤해질 것 같아서 뺐어요.",
    overview: "지구로 날아오는 혜성을 발견한 두 천문학자가 세상에 알리려 하지만, 아무도 진지하게 듣지 않는다.",
    rating: { votes: "8.6천", score: "7.1" },
    review: "웃다가 문득 서늘해지는 블랙 코미디예요.",
    otts: ["netflix", "wavve"],
  },
  {
    id: "eternal-sunshine",
    titleKo: "이터널 선샤인",
    year: "2004",
    genre: "로맨스",
    runtime: 108,
    lines: ["지우고 싶은 기억도 결국 나의 일부.", "조용히 다시 보게 해 주는 영화예요."],
    cover: "/images/drafts/poster-eternal-sunshine.png",
    tint: "18 58 66",
    linkBg: "rgb(6 20 23 / 0.45)",
    pickReason: "복잡한 마음을 억지로 정리하지 않아도 된다고 알려 줘서 골랐어요.",
    skipReason: "생각이 많아지는 영화라, 쉬고 싶은 오늘은 아껴 뒀어요.",
    overview: "헤어진 연인의 기억을 지우기로 한 조엘은, 기억이 사라져 갈수록 그 사랑을 놓고 싶지 않다는 걸 깨닫는다.",
    rating: { votes: "1.5만", score: "8.1" },
    review: "볼 때마다 다른 장면에서 마음이 멈추는 영화예요.",
    otts: ["watcha", "tving", "wavve"],
  },
  {
    id: "hachi",
    titleKo: "하치 이야기",
    year: "2009",
    genre: "드라마",
    runtime: 93,
    lines: ["같은 자리에서 이어지는 기다림.", "말없이 전해지는 사랑이 오래 남아요."],
    cover: "/images/drafts/cover-hachi.png",
    tint: "23 47 58",
    linkBg: "rgb(8 16 20 / 0.45)",
    pickReason: "말없이 곁에 있어 주는 마음이 위로가 될 것 같아서 골랐어요.",
    skipReason: "펑펑 울게 될 영화라, 오늘은 쉬는 쪽으로 가려고 뺐어요.",
    overview: "기차역에서 우연히 만난 강아지 하치와 교수 파커. 하치는 매일 같은 시간, 같은 자리에서 그를 기다린다.",
    rating: { votes: "7.4천", score: "8.0" },
    review: "알면서도 매번 우는 영화. 휴지는 꼭 옆에 두세요.",
    otts: ["netflix", "coupang"],
  },
];

