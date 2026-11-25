// 1차 FEELM(movie_film)의 테마 목록을 그대로 옮겼다.
// genres: TMDB 장르 id (| 는 OR)
export type Theme = { id: string; label: string; desc: string; genres: string };

export const themes: Theme[] = [
  { id: "romance", label: "설레는 사랑", desc: "마음이 말랑해지는 로맨스", genres: "10749" },
  { id: "healing", label: "위로가 되는 이야기", desc: "조용히 안아주는 드라마", genres: "18|10751" },
  { id: "trip", label: "떠나고 싶은 날", desc: "모험과 여행의 한가운데로", genres: "12|14" },
  { id: "laugh", label: "웃고 싶은 날", desc: "가볍게 웃으며 보는 영화", genres: "35" },
  { id: "night", label: "잠 못 드는 밤", desc: "몰입감 있는 스릴러·미스터리", genres: "53|9648" },
  { id: "music", label: "음악이 있는 영화", desc: "귀로 먼저 기억되는 장면들", genres: "10402" },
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
  romance: ["eternal", "forest", "hachi", "inside"],
  healing: ["forest", "hachi", "inside", "eternal"],
  trip: ["forest", "inside", "lookup", "hachi"],
  laugh: ["lookup", "inside", "forest", "hachi"],
  night: ["oldboy", "lookup", "eternal", "hachi"],
  music: ["inside", "eternal", "forest", "lookup"],
};

export function sampleThemeMovies(themeId: string): ThemeMovie[] {
  return (SAMPLE_BY_THEME[themeId] ?? []).map((key) => SAMPLE[key]);
}
