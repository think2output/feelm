import type { OttId } from "@/types/api";

// OTT 글자 로고 (public/images/ott, 태오). 흰 바탕 기준 그림이라 항상 흰 알약 안에 넣어 쓴다.
// w: 76×40 흰 알약 안에서 로고가 차지하는 폭(px). Figma "Logos (OTT)"에서 태오가 맞춘 비율이고, 높이는 그림 비율대로 따라온다.
// 쓰는 곳: 첫 화면 "어디서 보세요?" 칩(OttPicker), 결과 화면 "보러 가기"(WatchRow)
export const OTT_LOGO: Record<OttId, { src: string; w: number }> = {
  netflix: { src: "/images/ott/netflix.svg", w: 52 },
  tving: { src: "/images/ott/tving.svg", w: 52 },
  watcha: { src: "/images/ott/watcha.svg", w: 52 },
  disney: { src: "/images/ott/disney-plus.svg", w: 48 },
  coupang: { src: "/images/ott/coupang-play.png", w: 58 },
  wavve: { src: "/images/ott/wavve.png", w: 52 },
};
