// PRD(docs/designs/feelm-v1.md v1.8) 흐름을 보여 주는 시안용 예시 데이터.
// 추천 API·TMDB와 연결하지 않았다. 평점·평가 수·후기·볼 수 있는 곳은 모두 화면 구성을 보여 주기 위한 예시 값이다.

export const INPUT_MAX = 300;

// 화면 1의 예시 칩 (PRD 예시 그대로). 누르면 입력창에 채워지고 바로 보내진다.
export const EXAMPLE_CHIPS = ["너무 지쳤어", "기분 최고야", "아무 생각 없고 싶어", "울고 싶어", "가볍게 볼 거"];

export type Emotion = {
  id: string;
  /** "지금 ○○ 마음이구나"에 들어가는 말 */
  adjective: string;
  /** 사용자 문장에서 이 감정으로 읽는 단어들 (밑줄을 긋는다) */
  words: string[];
  /** 감정마다 미리 정해 둔 방향 칩 (PRD 화면 1-2) */
  directions: string[];
  /** "그냥 골라줘"일 때 쓰는 기본 방향 */
  fallback: string;
};

// 감정 목록은 8개로 확정 예정이다(11/26). 여기서는 PRD에 예시가 있는 두 가지만 넣었다.
export const EMOTIONS: Emotion[] = [
  {
    id: "sad",
    adjective: "슬픈",
    words: ["울고 싶", "슬프", "슬퍼", "눈물", "우울"],
    directions: ["실컷 울고 싶어", "위로받고 싶어", "기분을 바꾸고 싶어", "이 기분 그대로 있고 싶어"],
    fallback: "위로받고 싶어",
  },
  {
    id: "tired",
    adjective: "지친",
    words: ["지쳤", "지친", "지쳐", "피곤", "힘들", "혼나"],
    directions: ["아무 생각 없이 쉬고 싶어", "힘을 얻고 싶어", "웃고 싶어"],
    fallback: "아무 생각 없이 쉬고 싶어",
  },
];

// 예시 데이터라 어떤 문장이든 읽지 못하면 '지침'으로 본다
export function readEmotion(text: string): { emotion: Emotion; keywords: string[]; guess: string | null } {
  const emotion = EMOTIONS.find((e) => e.words.some((w) => text.includes(w))) ?? EMOTIONS[1];
  const keywords = emotion.words.filter((w) => text.includes(w));
  // 문장에 방향이 드러나 있으면 그 칩을 미리 강조한다
  const guess = text.includes("울고 싶") ? "실컷 울고 싶어" : text.includes("아무 생각") ? "아무 생각 없이 쉬고 싶어" : null;
  return { emotion, keywords, guess };
}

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
  rating: { votes: string; score: string };
  review: string;
};

// 순위 순서. 맨 앞이 1순위다.
export const CANDIDATES: Candidate[] = [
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
    pickReason: "큰 사건 없이 밥 짓고 계절이 바뀌는 걸 보기만 하면 돼서, 머리를 비우고 쉬기 좋아.",
    skipReason: "조용히 쉬기엔 좋지만, 오늘은 조금 더 기운이 나는 쪽을 골랐어.",
    overview: "뭐 하나 뜻대로 되지 않던 혜원은 도시를 떠나 고향 집으로 돌아온다. 직접 키운 작물로 한 끼 한 끼를 지어 먹으며 사계절을 보낸다.",
    rating: { votes: "1.2만", score: "7.8" },
    review: "아무 일도 일어나지 않는데, 보고 나면 이상하게 배가 고프고 마음이 편해져요.",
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
    pickReason: "지친 마음도 괜찮다고 다정하게 말해 주는 영화라서 골랐어.",
    skipReason: "좋은 영화지만, 지금은 내 감정을 들여다볼 힘도 없어 보여서 뺐어.",
    overview: "열한 살 라일리의 머릿속 감정 본부에서 기쁨과 슬픔이 길을 잃고, 다시 돌아가기 위한 여정을 떠난다.",
    rating: { votes: "2.1만", score: "7.9" },
    review: "슬픔이 왜 필요한지 알려 주는, 어른에게 더 와닿는 애니메이션이에요.",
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
    pickReason: "답답한 하루를 시원하게 비틀어 주는 영화라서 골랐어.",
    skipReason: "웃기긴 한데 2시간이 넘고, 보고 나면 더 피곤해질 것 같아서 뺐어.",
    overview: "지구로 날아오는 혜성을 발견한 두 천문학자가 세상에 알리려 하지만, 아무도 진지하게 듣지 않는다.",
    rating: { votes: "8.6천", score: "7.1" },
    review: "웃다가 문득 서늘해지는 블랙 코미디예요.",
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
    pickReason: "복잡한 마음을 억지로 정리하지 않아도 된다고 알려 줘서 골랐어.",
    skipReason: "생각이 많아지는 영화라, 쉬고 싶은 오늘은 아껴 뒀어.",
    overview: "헤어진 연인의 기억을 지우기로 한 조엘은, 기억이 사라져 갈수록 그 사랑을 놓고 싶지 않다는 걸 깨닫는다.",
    rating: { votes: "1.5만", score: "8.1" },
    review: "볼 때마다 다른 장면에서 마음이 멈추는 영화예요.",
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
    pickReason: "말없이 곁에 있어 주는 마음이 위로가 될 것 같아서 골랐어.",
    skipReason: "펑펑 울게 될 영화라, 오늘은 쉬는 쪽으로 가려고 뺐어.",
    overview: "기차역에서 우연히 만난 강아지 하치와 교수 파커. 하치는 매일 같은 시간, 같은 자리에서 그를 기다린다.",
    rating: { votes: "7.4천", score: "8.0" },
    review: "알면서도 매번 우는 영화. 휴지는 꼭 옆에 두세요.",
  },
];

// "보러 가기"가 바로 넘어가는 OTT. 예시로 모두 넷플릭스라고 가정했다 (실제 제공 여부는 확인하지 않았다)
export const WATCH_ON = "넷플릭스";

export const AFTER_MOODS = ["훨씬 나아졌어", "조금 나아졌어", "그대로야", "오히려 별로야", "안 봤어"];
