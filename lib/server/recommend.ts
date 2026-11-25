import "server-only";
import type { ApiError, OttId, RecommendRequestV0, RecommendResponseV0 } from "@/types/api";
import { takeColdStart } from "./coldStart";
import { hasCrisisWord } from "./crisisWords";
import { isRateLimited } from "./rateLimit";
import { mockErrorFor, mockRecommend } from "./mockRecommend";

// POST /api/recommend 처리 순서 (v0):
// ① 입력 검사 → ② 위기 단어 확인(AI 부르기 전) → ③ 요청 제한 → ④ 추천
// 지금 ④는 가짜 응답이에요. 실제 AI·TMDB를 붙일 때 ④만 바꾸면 응답 모양은 그대로예요.
// 실제 TMDB를 붙일 때: TMDB가 돌려준 OTT 중 OttId 6개(types/api.ts)가 아닌 곳은 providers에서 빼요.

const MAX_TEXT = 300;
const OTT_IDS: OttId[] = ["netflix", "tving", "coupang", "disney", "wavve", "watcha"];

const ERROR_STATUS: Record<ApiError, number> = {
  invalid_input: 400,
  rate_limited: 429,
  daily_cap: 429,
  budget_exhausted: 503,
  timeout: 504,
  ai_invalid: 502,
  no_provider: 200,
};

export type HandlerResult = { status: number; body: RecommendResponseV0 };

const fail = (error: ApiError): HandlerResult => ({
  status: ERROR_STATUS[error],
  body: { ok: false, error },
});

// 브라우저가 보낸 값은 믿지 않고 모양을 하나씩 확인해요. 틀리면 null.
function parseRequest(raw: unknown): RecommendRequestV0 | null {
  if (typeof raw !== "object" || raw === null) return null;
  const r = raw as Record<string, unknown>;
  if (typeof r.text !== "string") return null;
  const text = r.text.trim();
  if (text.length === 0 || text.length > MAX_TEXT) return null;
  if (!Array.isArray(r.my_ott) || !r.my_ott.every((o) => OTT_IDS.includes(o as OttId))) return null;
  if (r.chip_id !== undefined && typeof r.chip_id !== "string") return null;
  if (r.skip_crisis_check !== undefined && typeof r.skip_crisis_check !== "boolean") return null;
  return {
    text,
    my_ott: r.my_ott as OttId[],
    chip_id: r.chip_id as string | undefined,
    skip_crisis_check: r.skip_crisis_check as boolean | undefined,
  };
}

export function handleRecommend(raw: unknown, ip: string): HandlerResult {
  const startedAt = Date.now();

  const req = parseRequest(raw);
  if (!req) return fail("invalid_input");

  // 위기 확인은 요청 제한보다 먼저 해요. 비용이 들지 않고, 너무 자주 보낸 사람도 109 안내는 꼭 봐야 해요.
  // 사용자가 "영화 추천 계속 볼게요"를 누른 경우만 건너뛰어요.
  // 브라우저가 처음부터 붙여 보내도 영향받는 사람은 본인뿐이라 일부러 허용해요 (개발 가이드 5절).
  if (!req.skip_crisis_check && hasCrisisWord(req.text)) {
    return { status: 200, body: { ok: true, crisis: true } };
  }

  if (isRateLimited(ip)) return fail("rate_limited");

  const mockError = mockErrorFor(req.text);
  if (mockError) return fail(mockError);

  // 첫 요청 표시는 추천에 성공할 때만 써요. 오류로 끝난 요청이 써 버리면 GA의 cold_start가 틀려져요.
  return { status: 200, body: mockRecommend(req.my_ott, takeColdStart(), startedAt) };
}
