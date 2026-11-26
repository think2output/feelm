import type { OttId, Provider } from "@/types/api";

// ⚠️ 임시(더미) 데이터. 랭킹·테마·찜 탭의 화면 구성을 보여 주기 위한 예시다 (v1 시안의 예시 데이터를 그대로 가져옴).
// 평점·평가 수·볼 수 있는 곳·테마 분류는 모두 지어낸 값이고, 서버·TMDB와 연결되어 있지 않다.
// 서버 API가 생기면 이 파일과 public/images/drafts 의 포스터를 지우고 서버 값으로 바꾼다.

// ── 테마 탭 ──────────────────────────────────────────────
export type Theme = { id: string; label: string; desc: string };

export const THEMES: Theme[] = [
  { id: "romance", label: "설레는 사랑", desc: "마음이 말랑해지는 로맨스" },
  { id: "healing", label: "위로가 되는 이야기", desc: "조용히 안아주는 드라마" },
  { id: "trip", label: "떠나고 싶은 날", desc: "모험과 여행의 한가운데로" },
  { id: "laugh", label: "웃고 싶은 날", desc: "가볍게 웃으며 보는 영화" },
  { id: "night", label: "잠 못 드는 밤", desc: "몰입감 있는 스릴러·미스터리" },
  { id: "music", label: "음악이 있는 영화", desc: "귀로 먼저 기억되는 장면들" },
];

export type ThemeMovie = { id: number; title: string; blurb: string; poster: string };

const SAMPLE = {
  eternal: { id: 1, title: "이터널 선샤인", blurb: "지우고 싶은 기억도 결국 나의 일부. 조용히 다시 보게 해 주는 영화예요.", poster: "/images/drafts/poster-eternal-sunshine.png" },
  forest: { id: 2, title: "리틀 포레스트", blurb: "계절마다 차려지는 한 끼의 위로. 잠시 쉬어 가도 괜찮다고 말해 줘요.", poster: "/images/drafts/cover-little-forest.png" },
  hachi: { id: 3, title: "하치 이야기", blurb: "같은 자리에서 이어지는 기다림. 말없이 전해지는 사랑이 오래 남아요.", poster: "/images/drafts/cover-hachi.png" },
  inside: { id: 4, title: "인사이드 아웃", blurb: "기쁨도 슬픔도 모두 소중한 마음. 내 안의 감정들을 다정하게 만나 봐요.", poster: "/images/drafts/cover-inside-out.png" },
  lookup: { id: 5, title: "돈 룩 업", blurb: "지구의 위기 앞에서도 엇갈리는 시선. 웃고 나면 더 서늘해지는 풍자예요.", poster: "/images/drafts/cover-dont-look-up.png" },
  oldboy: { id: 6, title: "올드보이", blurb: "이유도 모른 채 갇힌 15년. 끝까지 눈을 뗄 수 없는 복수극이에요.", poster: "/images/drafts/poster-oldboy.png" },
} satisfies Record<string, ThemeMovie>;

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

// ── 랭킹 탭 ──────────────────────────────────────────────
export type RankedMovie = {
  id: string;
  title: string;
  year: number;
  runtime: number;
  genre: string;
  image: string;
  /** 포스터 아래로 번지는 바탕색 (r g b) */
  tint: string;
  rating: string;
  otts: OttId[];
};

// 평점이 높은 순서로 적어 둔다
export const RANKED: RankedMovie[] = [
  { id: "eternal-sunshine", title: "이터널 선샤인", year: 2004, runtime: 108, genre: "로맨스", image: "/images/drafts/poster-eternal-sunshine.png", tint: "18 58 66", rating: "8.1", otts: ["watcha", "tving"] },
  { id: "hachi", title: "하치 이야기", year: 2009, runtime: 93, genre: "드라마", image: "/images/drafts/cover-hachi.png", tint: "23 47 58", rating: "8.0", otts: ["netflix", "coupang"] },
  { id: "inside-out", title: "인사이드 아웃", year: 2015, runtime: 95, genre: "애니메이션", image: "/images/drafts/cover-inside-out.png", tint: "35 24 85", rating: "7.9", otts: ["disney"] },
  { id: "little-forest", title: "리틀 포레스트", year: 2018, runtime: 103, genre: "드라마", image: "/images/drafts/cover-little-forest.png", tint: "52 66 37", rating: "7.8", otts: ["netflix", "tving", "watcha"] },
  { id: "dont-look-up", title: "돈 룩 업", year: 2021, runtime: 138, genre: "코미디", image: "/images/drafts/cover-dont-look-up.png", tint: "83 59 39", rating: "7.1", otts: ["netflix"] },
];

// 더미 영화는 볼 수 있는 곳도 지어낸 값이라, 영화 페이지가 아니라 각 OTT의 첫 화면으로만 보낸다
const OTT_HOME: Record<OttId, string> = {
  netflix: "https://www.netflix.com/",
  tving: "https://www.tving.com/",
  coupang: "https://www.coupangplay.com/",
  disney: "https://www.disneyplus.com/",
  wavve: "https://www.wavve.com/",
  watcha: "https://watcha.com/",
};

/** 더미 OTT 목록을 "볼 수 있는 곳" 줄(WatchRow)이 받는 모양으로 바꾼다 */
export function dummyProviders(otts: OttId[], myOtt: OttId[]): Provider[] {
  return otts.map((id) => ({ id, name: id, logo_path: "", url: OTT_HOME[id], link_type: "detail", is_my_ott: myOtt.includes(id) }));
}
