// 시안 화면에 쓰는 예시 데이터. 실제 추천 API와 연결하지 않았고, 영화·문구는 Figma 시안의 예시 그대로다.

export type Mood = { id: string; label: string };

export const moods: Mood[] = [
  { id: "happy", label: "행복한 하루였어요" },
  { id: "tired", label: "조금 지쳤어요" },
  { id: "soso", label: "그냥 그랬어요" },
  { id: "complex", label: "마음이 복잡해요" },
  { id: "comfort", label: "위로가 필요해요" },
];

export const GREETING = "오늘 하루도 수고했어요.\n어떤 하루였나요?";
export const GUIDE_SOFT = "말하거나 적어 주시면, 지금 마음에 어울리는 영화를 골라 드릴게요.";
export const EXAMPLE_INPUT = "오늘 야근해서 너무 지쳤어요";
export const ANSWER = "오늘은 꽤 지친 하루였나 봐요.\n쉬어 가도 괜찮아요.";
export const READING_TAGS = ["지침", "복잡한 마음", "쉬고 싶음"];

export type Movie = {
  id: string;
  titleKo: string;
  titleEn: string;
  year: string;
  blurb: string;
  poster?: string; // 없으면 포스터 자리에 대체 그라데이션이 보인다
  adult?: boolean;
  hidden?: boolean;
};

// 시안 A·B의 다섯 편. 포스터가 없는 두 편은 Figma에서도 Poster의 Fallback 상태다.
export const movies: Movie[] = [
  { id: "paterson", titleKo: "패터슨", titleEn: "Paterson", year: "2016", blurb: "별일 없는 하루에도 시가 숨어 있다는 걸 보여 줘요.", hidden: true },
  {
    id: "little-forest",
    titleKo: "리틀 포레스트",
    titleEn: "Little Forest",
    year: "2018",
    blurb: "지친 하루 끝에, 스스로를 돌보는 법을 천천히 떠올리게 해요.",
    poster: "/images/drafts/poster-little-forest.png",
  },
  {
    id: "eternal-sunshine",
    titleKo: "이터널 선샤인",
    titleEn: "Eternal Sunshine of the Spotless Mind",
    year: "2004",
    blurb: "복잡한 마음을 억지로 정리하지 않아도 된다고 알려줘요.",
    poster: "/images/drafts/poster-eternal-sunshine.png",
  },
  {
    id: "oldboy",
    titleKo: "올드보이",
    titleEn: "Oldboy",
    year: "2003",
    blurb: "답을 찾고 싶은 마음이 클 때, 끝까지 붙잡고 보게 되는 영화예요.",
    poster: "/images/drafts/poster-oldboy.png",
    adult: true,
  },
  { id: "walter-mitty", titleKo: "월터의 상상은 현실이 된다", titleEn: "The Secret Life of Walter Mitty", year: "2013", blurb: "멈춰 있던 마음을 한 걸음 밖으로 데려가 줘요." },
];

export type CoverMovie = {
  id: string;
  titleKo: string;
  lines: [string, string];
  cover: string;
  tint: string; // 포스터 아래로 번지는 바탕색 (r g b)
  linkBg: string; // 보러 가기 버튼 바탕
};

// 시안 C의 카드 띠. 포스터가 카드 전체를 덮는 새 카드(추천카드 페이지)다.
export const coverMovies: CoverMovie[] = [
  {
    id: "little-forest",
    titleKo: "리틀 포레스트",
    lines: ["계절마다 차려지는 한 끼의 위로.", "잠시 쉬어 가도 괜찮다고 말해 줘요."],
    cover: "/images/drafts/cover-little-forest.png",
    tint: "52 66 37",
    linkBg: "rgb(18 23 13 / 0.45)",
  },
  {
    id: "hachi",
    titleKo: "하치 이야기",
    lines: ["같은 자리에서 이어지는 기다림.", "말없이 전해지는 사랑이 오래 남아요."],
    cover: "/images/drafts/cover-hachi.png",
    tint: "23 47 58",
    linkBg: "rgb(8 16 20 / 0.45)",
  },
  {
    id: "inside-out",
    titleKo: "인사이드 아웃",
    lines: ["기쁨도 슬픔도 모두 소중한 마음.", "내 안의 감정들을 다정하게 만나 봐요."],
    cover: "/images/drafts/cover-inside-out.png",
    tint: "35 24 85",
    linkBg: "rgb(12 8 30 / 0.45)",
  },
  {
    id: "dont-look-up",
    titleKo: "돈 룩 업",
    lines: ["지구의 위기 앞에서도 엇갈리는 시선.", "웃고 나면 더 서늘해지는 풍자예요."],
    cover: "/images/drafts/cover-dont-look-up.png",
    tint: "83 59 39",
    linkBg: "rgb(29 21 14 / 0.45)",
  },
];
