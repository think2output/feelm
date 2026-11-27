// v1 테마 목록. 홈이 "지금 기분"을 묻기 때문에, 테마는 기분과 겹치지 않게 두 가지 질문으로 나눈다.
//   when  — 언제 볼까요(상황)
//   after — 어떤 여운이 남을까요(끝맛)
// 장르 이름(로맨스·스릴러)을 그대로 쓰지 않고, 어둡고 무거운 테마(우울을 키우는 쪽)는 두지 않는다.
// genres: TMDB 장르 id (| 는 OR). 지금 /api/themes는 장르로만 거른다.
// rule: 실제로 고를 때 더해 볼 조건(러닝타임·키워드 등). 서버 담당이 확정할 예시라 화면에는 쓰지 않는다.
export type ThemeGroup = "when" | "after";
export type Theme = { id: string; group: ThemeGroup; label: string; desc: string; genres: string; rule?: string };

export const THEME_GROUPS: { id: ThemeGroup; label: string }[] = [
  { id: "when", label: "언제 볼까요" },
  { id: "after", label: "어떤 여운이 남을까요" },
];

export const themes: Theme[] = [
  { id: "after-work", group: "when", label: "퇴근하고 지친 밤", desc: "두 시간 안에 끝나는 가벼운 영화", genres: "35|10751", rule: "러닝타임 110분 이하" },
  { id: "rainy", group: "when", label: "비 오는 날", desc: "창밖 빗소리와 어울리는 영화", genres: "18|10749", rule: "TMDB 키워드 '비(rain)'" },
  { id: "dawn", group: "when", label: "잠 안 오는 새벽", desc: "불 끄고 혼자 빠져드는 영화", genres: "53|9648" },
  { id: "weekend", group: "when", label: "아무 약속 없는 주말", desc: "길어도 좋은, 푹 빠지는 이야기", genres: "12|14", rule: "러닝타임 140분 이상" },
  { id: "warm", group: "after", label: "마음이 데워지는 엔딩", desc: "다 보고 나면 따뜻해지는 영화", genres: "10751|18", rule: "평점 높은 순" },
  { id: "linger", group: "after", label: "한참 멍해지는 영화", desc: "엔딩 크레딧까지 보게 되는 영화", genres: "18", rule: "평가 수 많고 평점 높은 순" },
  { id: "relief", group: "after", label: "속이 뻥 뚫리는 영화", desc: "보고 나면 개운한 영화", genres: "28" },
  { id: "flutter", group: "after", label: "설레는 채로 잠들기", desc: "자기 전에 보기 좋은 사랑 이야기", genres: "10749" },
];

export type ThemeMovie = {
  id: number;
  title: string; // 원제
  titleKo: string;
  blurb: string;
  poster: string;
};

// 예시 데이터: TMDB를 부르지 않고 저장소에 있는 포스터 이미지로 테마 탭을 채운다(v1 시안용).
// 어떤 영화가 어느 테마에 속하는지는 화면 구성을 보여 주기 위한 예시다. 실제 목록은 /api/themes가 TMDB에서 가져온다.
const SAMPLE: Record<string, ThemeMovie> = {
  eternal: { id: 1, title: "Eternal Sunshine of the Spotless Mind", titleKo: "이터널 선샤인", blurb: "지우고 싶은 기억도 결국 나의 일부. 조용히 다시 보게 해 주는 영화예요.", poster: "/images/drafts/poster-eternal-sunshine.png" },
  forest: { id: 2, title: "Little Forest", titleKo: "리틀 포레스트", blurb: "계절마다 차려지는 한 끼의 위로. 잠시 쉬어 가도 괜찮다고 말해 줘요.", poster: "/images/drafts/cover-little-forest.png" },
  hachi: { id: 3, title: "Hachi: A Dog's Tale", titleKo: "하치 이야기", blurb: "같은 자리에서 이어지는 기다림. 말없이 전해지는 사랑이 오래 남아요.", poster: "/images/drafts/cover-hachi.png" },
  inside: { id: 4, title: "Inside Out", titleKo: "인사이드 아웃", blurb: "기쁨도 슬픔도 모두 소중한 마음. 내 안의 감정들을 다정하게 만나 봐요.", poster: "/images/drafts/cover-inside-out.png" },
  lookup: { id: 5, title: "Don't Look Up", titleKo: "돈 룩 업", blurb: "지구의 위기 앞에서도 엇갈리는 시선. 웃고 나면 더 서늘해지는 풍자예요.", poster: "/images/drafts/cover-dont-look-up.png" },
  oldboy: { id: 6, title: "Oldboy", titleKo: "올드보이", blurb: "이유도 모른 채 갇힌 15년. 끝까지 눈을 뗄 수 없는 복수극이에요.", poster: "/images/drafts/poster-oldboy.png" },
};

const SAMPLE_BY_THEME: Record<string, (keyof typeof SAMPLE)[]> = {
  "after-work": ["lookup", "inside", "forest", "hachi"],
  rainy: ["eternal", "forest", "hachi", "inside"],
  dawn: ["oldboy", "eternal", "lookup", "inside"],
  weekend: ["inside", "lookup", "oldboy", "forest"],
  warm: ["hachi", "forest", "inside", "eternal"],
  linger: ["eternal", "hachi", "oldboy", "forest"],
  relief: ["oldboy", "lookup", "inside", "hachi"],
  flutter: ["eternal", "forest", "inside", "hachi"],
};

export function sampleThemeMovies(themeId: string): ThemeMovie[] {
  return (SAMPLE_BY_THEME[themeId] ?? []).map((key) => SAMPLE[key]);
}
