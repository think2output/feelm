import "server-only";
import type { ApiError, OttId, RecommendRequest, RecommendSuccess, RecommendSuccessV0 } from "@/types/api";

// 가짜 응답 단계 전용 파일. 실제 AI·TMDB 연결이 끝나면 이 파일을 지워요.
// 화면이 실제 API 주소로 먼저 연결해 볼 수 있게, 약속(types/api.ts) 모양 그대로 고정된 값을 돌려줘요.
// 이미지 경로는 TMDB에 실제로 있는 경로라 화면에서 이미지가 보여요.

const MOCK_MOVIE: RecommendSuccessV0["movie"] = {
  id: 496243,
  title: "기생충",
  original_title: "기생충",
  year: 2019,
  poster_path: "/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
  overview:
    "[가짜 응답] 전원 백수로 살 길 막막하지만 사이는 좋은 기택 가족. 장남 기우가 박 사장네 과외 선생이 되면서 두 가족의 만남이 걷잡을 수 없는 사건으로 번져 간다.",
  runtime: 132,
  rating: 8.5,
  vote_count: 18000,
  genres: ["코미디", "스릴러", "드라마"],
  still_paths: ["/TU9NIjwzjoKPwQHoHshkFcQUCG.jpg", "/ApiBzeaa95TNYliSbQ8pJv4Fje7.jpg"],
  reason: "[가짜 응답] 지친 하루에 몰입해서 다른 생각을 잊게 해 줄 영화예요.",
  providers: [
    {
      id: "netflix",
      name: "Netflix",
      logo_path: "/pbpMk2JmcoNnQwx5JGpXngfoWtp.jpg",
      url: "https://www.netflix.com/search?q=%EA%B8%B0%EC%83%9D%EC%B6%A9",
      link_type: "search",
      is_my_ott: false, // 요청의 my_ott에 따라 아래에서 바꿔요
    },
  ],
};

export function mockRecommendV0(
  myOtt: OttId[],
  coldStart: boolean,
  startedAt: number,
): RecommendSuccessV0 {
  const providers = MOCK_MOVIE.providers.map((p) => ({ ...p, is_my_ott: myOtt.includes(p.id) }));
  return {
    ok: true,
    recommendation_id: crypto.randomUUID(),
    emotion: "tired",
    message: "[가짜 응답] 오늘 많이 지쳤구나. 생각을 잠깐 내려놓을 영화를 골라 봤어요.",
    movie: { ...MOCK_MOVIE, providers },
    meta: {
      latency_ms: Date.now() - startedAt,
      cold_start: coldStart,
      on_my_ott: providers.some((p) => p.is_my_ott),
    },
  };
}

// 관객 반응 예시 3줄 (실제 댓글 요약 아님). 실제 값과 같은 규칙: 한 줄 40자 안, 원문 인용·스포일러 없음
const MOCK_AUDIENCE_NOTES = [
  "[가짜] 웃다가 어느 순간 숨죽이게 된다는 반응이 많아요",
  "[가짜] 끝나고 한참 여운이 남는다는 이야기가 많아요",
  "[가짜] 두 번째 볼 때 더 많이 보인다는 평이에요",
];

// 첫 배포 모양의 가짜 추천. 요청의 감정·방향을 그대로 돌려주고, 영화는 위와 같은 한 편이에요.
// 화면이 "19" 배지를 확인할 수 있게, 문장이 "테스트:adult"면 adult_only를 true로 줘요.
// 관객 반응은 기본으로 3줄을 주고, 문장이 "테스트:no_notes"면 칸을 빼서 화면의 칸 숨김을 볼 수 있게 해요.
export function mockRecommend(req: RecommendRequest, coldStart: boolean, startedAt: number): RecommendSuccess {
  const providers = MOCK_MOVIE.providers.map((p) => ({ ...p, is_my_ott: req.my_ott.includes(p.id) }));
  return {
    ok: true,
    recommendation_id: crypto.randomUUID(),
    emotion: req.emotion,
    direction: req.direction,
    message: `[가짜 응답] ${req.emotion} 마음에 ${req.direction} 쪽으로 골라 봤어요.`,
    movie: {
      ...MOCK_MOVIE,
      providers,
      adult_only: req.text.trim() === "테스트:adult",
      ...(req.text.trim() === "테스트:no_notes" ? {} : { audience_notes: MOCK_AUDIENCE_NOTES }),
    },
    rejects: [], // 키가 없을 때의 가짜 응답이라 연출 후보는 비워 둔다(화면은 연출을 건너뜀). 실제 후보는 실제 로직에서만
    meta: {
      latency_ms: Date.now() - startedAt,
      cold_start: coldStart,
      on_my_ott: providers.some((p) => p.is_my_ott),
    },
  };
}

// 화면이 오류 화면을 확인할 수 있게, 입력이 "테스트:<오류코드>"면 그 오류를 돌려줘요.
const MOCK_ERRORS: ApiError[] = ["rate_limited", "daily_cap", "budget_exhausted", "timeout", "ai_invalid", "no_provider"];

export function mockErrorFor(text: string): ApiError | null {
  const match = /^테스트:(\w+)$/.exec(text.trim());
  const code = match?.[1] as ApiError | undefined;
  return code && MOCK_ERRORS.includes(code) ? code : null;
}
