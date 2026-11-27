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

// TMDB 공식 이미지 주소(w500). API 키 없이 열리는 공개 주소라 시안에서 바로 쓴다. src/lib/tmdb.ts의 IMG와 같은 값.
const TMDB_IMG = "https://image.tmdb.org/t/p/w500";

// 예시 데이터: TMDB API를 부르지 않고 포스터 주소만으로 테마 탭을 채운다(v1 시안용).
// 어떤 영화가 어느 테마에 속하는지는 화면 구성을 보여 주기 위한 예시다. 실제 목록은 /api/themes가 TMDB에서 가져온다.
const SAMPLE: Record<string, ThemeMovie> = {
  eternal: { id: 1, title: "Eternal Sunshine of the Spotless Mind", titleKo: "이터널 선샤인", blurb: "지우고 싶은 기억도 결국 나의 일부. 조용히 다시 보게 해 주는 영화예요.", poster: "/images/drafts/poster-eternal-sunshine.png" },
  forest: { id: 2, title: "Little Forest", titleKo: "리틀 포레스트", blurb: "계절마다 차려지는 한 끼의 위로. 잠시 쉬어 가도 괜찮다고 말해 줘요.", poster: "/images/drafts/cover-little-forest.png" },
  hachi: { id: 3, title: "Hachi: A Dog's Tale", titleKo: "하치 이야기", blurb: "같은 자리에서 이어지는 기다림. 말없이 전해지는 사랑이 오래 남아요.", poster: "/images/drafts/cover-hachi.png" },
  inside: { id: 4, title: "Inside Out", titleKo: "인사이드 아웃", blurb: "기쁨도 슬픔도 모두 소중한 마음. 내 안의 감정들을 다정하게 만나 봐요.", poster: "/images/drafts/cover-inside-out.png" },
  lookup: { id: 5, title: "Don't Look Up", titleKo: "돈 룩 업", blurb: "지구의 위기 앞에서도 엇갈리는 시선. 웃고 나면 더 서늘해지는 풍자예요.", poster: "/images/drafts/cover-dont-look-up.png" },
  oldboy: { id: 6, title: "Oldboy", titleKo: "올드보이", blurb: "이유도 모른 채 갇힌 15년. 끝까지 눈을 뗄 수 없는 복수극이에요.", poster: "/images/drafts/poster-oldboy.png" },
  // 아래는 TMDB 이미지 주소로 바로 불러오는 포스터(11/27 추가). id는 TMDB 영화 id, 포스터는 한국어 포스터(ko-KR)다.
  abouttime: { id: 122906, title: "About Time", titleKo: "어바웃 타임", blurb: "몇 번이고 다시 살아 보는 평범한 하루. 지금이 가장 좋은 때라고 말해 줘요.", poster: `${TMDB_IMG}/moi7AXSaOkIsHAi5h4jdz8ky4h1.jpg` },
  lalaland: { id: 313369, title: "La La Land", titleKo: "라라랜드", blurb: "꿈과 사랑 사이에서 엇갈린 두 사람. 마지막 장면이 오래 머물러요.", poster: `${TMDB_IMG}/ad9ndytwOckyShSc0A6tx1rZRkW.jpg` },
  begin: { id: 198277, title: "Begin Again", titleKo: "비긴 어게인", blurb: "길 위에서 다시 시작하는 노래. 지친 하루 끝에 가볍게 들어 보기 좋아요.", poster: `${TMDB_IMG}/xVXC1mDkjJ1pK9tTFgO2DGPavJj.jpg` },
  walter: { id: 116745, title: "The Secret Life of Walter Mitty", titleKo: "월터의 상상은 현실이 된다", blurb: "상상만 하던 사람이 진짜로 떠나는 여행. 보고 나면 숨이 트여요.", poster: `${TMDB_IMG}/88J7DQ0Yn6MIqXaAiTgjyErzPnh.jpg` },
  up: { id: 14160, title: "Up", titleKo: "업", blurb: "풍선을 단 집과 함께 떠나는 약속. 첫 10분부터 마음이 데워져요.", poster: `${TMDB_IMG}/lL2WzkjLZP0RkPgUhybBjb9x9SL.jpg` },
  stillwalk: { id: 25050, title: "Still Walking", titleKo: "걸어도 걸어도", blurb: "여름날 하루, 오랜만에 모인 가족. 별일 없는 대화가 조용히 스며들어요.", poster: `${TMDB_IMG}/dyHe44XGmpMlbDajZi2zrOpzBpd.jpg` },
  notebook: { id: 11036, title: "The Notebook", titleKo: "노트북", blurb: "비 내리는 호숫가에서 다시 만난 두 사람. 오래 기억되는 사랑 이야기예요.", poster: `${TMDB_IMG}/ntdgcdsmMuHd9s4oEKTvWDiUyU7.jpg` },
  parasite: { id: 496243, title: "Parasite", titleKo: "기생충", blurb: "반지하와 언덕 위 집 사이의 계단. 끝까지 예측할 수 없이 몰아쳐요.", poster: `${TMDB_IMG}/jjHccoFjbqlfr4VGLVLT7yek0Xn.jpg` },
  interstellar: { id: 157336, title: "Interstellar", titleKo: "인터스텔라", blurb: "우주 너머로 떠난 아버지의 약속. 긴 러닝타임이 오히려 반가워요.", poster: `${TMDB_IMG}/gDN2NWtHbs8ZWEBQM8Dh5OVXdb4.jpg` },
  paddington: { id: 346648, title: "Paddington 2", titleKo: "패딩턴 2", blurb: "누구에게나 친절한 곰 한 마리. 보는 내내 입꼬리가 올라가요.", poster: `${TMDB_IMG}/pNhRayaQXxCDAb4h4Yx1m0qxSsF.jpg` },
  idiots: { id: 20453, title: "3 Idiots", titleKo: "세 얼간이", blurb: "점수보다 좋아하는 걸 따라간 친구들. 웃다 보면 속이 시원해져요.", poster: `${TMDB_IMG}/9zQdFVyDoXqFmGYXp4obna6FEMh.jpg` },
  decision: { id: 705996, title: "Decision to Leave", titleKo: "헤어질 결심", blurb: "안개처럼 번지는 의심과 마음. 다 보고 나서도 한참 생각나요.", poster: `${TMDB_IMG}/rXEJ28XDQsogIGqwVEgwM2oDdpl.jpg` },
};

// 테마마다 서로 다른 영화가 보이도록 나눴다. 각 테마의 rule(러닝타임 등)에 대체로 맞췄지만 화면 구성을 보여 주기 위한 예시다.
const SAMPLE_BY_THEME: Record<string, (keyof typeof SAMPLE)[]> = {
  "after-work": ["begin", "paddington", "forest", "up"],
  rainy: ["notebook", "stillwalk", "abouttime", "eternal"],
  dawn: ["parasite", "decision", "oldboy", "eternal"],
  weekend: ["interstellar", "idiots", "parasite", "walter"],
  warm: ["up", "hachi", "paddington", "stillwalk"],
  linger: ["lalaland", "interstellar", "decision", "eternal"],
  relief: ["idiots", "walter", "lookup", "oldboy"],
  flutter: ["abouttime", "lalaland", "notebook", "begin"],
};

export function sampleThemeMovies(themeId: string): ThemeMovie[] {
  return (SAMPLE_BY_THEME[themeId] ?? []).map((key) => SAMPLE[key]);
}
