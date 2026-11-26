import "server-only";
import type { EmotionResponse } from "@/types/api";
import { hasCrisisWord } from "./crisisWords";
import { mockEmotion } from "./mockEmotion";
import { mockErrorFor } from "./mockRecommend";
import { isRateLimited } from "./rateLimit";
import { fail, parseText, type HandlerResult } from "./recommend";

// POST /api/emotion 처리 순서:
// ① 입력 검사 → ② 위기 단어 확인(AI 부르기 전) → ③ 요청 제한 → ④ 감정 읽기
// 지금 ④는 가짜 응답이에요. 실제 AI를 붙여도 응답 모양은 그대로예요.
// AI가 4초 안에 못 읽거나 오류가 나면 오류 대신 emotion: null을 보내요(화면이 감정 목록 칩을 보여 줌).
// 그래서 이 API가 보내는 오류는 invalid_input·rate_limited·budget_exhausted뿐이에요.

export function handleEmotion(raw: unknown, ip: string): HandlerResult<EmotionResponse> {
  if (typeof raw !== "object" || raw === null) return fail("invalid_input");
  const r = raw as Record<string, unknown>;
  const base = parseText(r);
  if (!base) return fail("invalid_input");
  if (r.skip_crisis_check !== undefined && typeof r.skip_crisis_check !== "boolean") return fail("invalid_input");

  // 위기 확인은 요청 제한보다 먼저 해요. 너무 자주 보낸 사람도 109 안내는 꼭 봐야 해요.
  if (r.skip_crisis_check !== true && hasCrisisWord(base.text)) {
    return { status: 200, body: { ok: true, crisis: true } };
  }

  // 감정 읽기와 추천은 횟수를 따로 세요. 같이 세면 추천 한 번에 2회씩 써서 하루 50번만 추천받게 돼요.
  if (isRateLimited(`emotion:${ip}`)) return fail("rate_limited");

  const mockError = mockErrorFor(base.text);
  if (mockError === "rate_limited" || mockError === "budget_exhausted") return fail(mockError);

  return { status: 200, body: mockEmotion(base.text) };
}
