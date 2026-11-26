// ⚠️ 임시(더미) 데이터. 고르는 과정 연출에서 "빠지는 후보"로 지나가는 영화 예시다 (v1 시안의 예시 데이터를 그대로 가져옴).
// AI가 실제로 고민한 후보가 아니다. 서버가 추천 응답에 후보(제목·포스터·뺀 이유)를 담아 주면 이 파일과
// public/images/drafts 의 포스터를 지우고, Picking에 서버 값을 넘긴다.

export type PickingReject = {
  title: string;
  /** 포스터 이미지 주소 */
  image: string;
  /** 포스터 아래로 번지는 바탕색 (r g b) */
  tint: string;
  /** 카드에 보이는 소개 두 줄 */
  lines: [string, string];
  /** 들여다볼 때 떠오르는 뺀 이유 */
  reason: string;
};

export const DUMMY_REJECTS: PickingReject[] = [
  {
    title: "하치 이야기",
    image: "/images/drafts/cover-hachi.png",
    tint: "23 47 58",
    lines: ["같은 자리에서 이어지는 기다림.", "말없이 전해지는 사랑이 오래 남아요."],
    reason: "펑펑 울게 될 영화라, 오늘은 쉬는 쪽으로 가려고 뺐어요.",
  },
  {
    title: "돈 룩 업",
    image: "/images/drafts/cover-dont-look-up.png",
    tint: "83 59 39",
    lines: ["지구의 위기 앞에서도 엇갈리는 시선.", "웃고 나면 더 서늘해지는 풍자예요."],
    reason: "웃기긴 한데 2시간이 넘고, 보고 나면 더 피곤해질 것 같아서 뺐어요.",
  },
  {
    title: "이터널 선샤인",
    image: "/images/drafts/poster-eternal-sunshine.png",
    tint: "18 58 66",
    lines: ["지우고 싶은 기억도 결국 나의 일부.", "조용히 다시 보게 해 주는 영화예요."],
    reason: "생각이 많아지는 영화라, 쉬고 싶은 오늘은 아껴 뒀어요.",
  },
  {
    title: "인사이드 아웃",
    image: "/images/drafts/cover-inside-out.png",
    tint: "35 24 85",
    lines: ["기쁨도 슬픔도 모두 소중한 마음.", "내 안의 감정들을 다정하게 만나 봐요."],
    reason: "좋은 영화지만, 지금은 감정을 들여다볼 힘도 없어 보여서 뺐어요.",
  },
  {
    title: "리틀 포레스트",
    image: "/images/drafts/cover-little-forest.png",
    tint: "52 66 37",
    lines: ["계절마다 차려지는 한 끼의 위로.", "잠시 쉬어 가도 괜찮다고 말해 줘요."],
    reason: "조용히 쉬기엔 좋지만, 오늘은 조금 더 기운이 나는 쪽을 골랐어요.",
  },
];
