import "server-only";

// OpenAI 호출을 한 곳에 모은 파일. 감정 읽기와 추천이 같이 쓴다.
// 모델은 환경변수 OPENAI_MODEL(기본 gpt-6-luna, 동훈 결정 11/26).
// 응답은 항상 JSON 한 덩어리로 받는다(response_format: json_object).

const MODEL = process.env.OPENAI_MODEL || "gpt-6-luna";
// 추론 모델은 생각하는 데도 토큰을 써서 느려진다. 짧은 판단만 하므로 낮게 둔다. 비우면 보내지 않는다.
const REASONING = process.env.OPENAI_REASONING_EFFORT ?? "low";

/** 충전금이 떨어졌을 때. 재시도하지 않고 budget_exhausted로 보낸다 (설계 문서 "예산 소진 감지") */
export class BudgetError extends Error {}
/** 시간 초과·형식 오류·그 밖의 실패 */
export class AiError extends Error {}

export const aiReady = () => Boolean(process.env.OPENAI_API_KEY);

export async function chatJson<T>(
  system: string,
  user: string,
  maxTokens: number,
  timeoutMs: number,
  effort: string = REASONING, // 호출마다 추론 정도를 바꿀 수 있게
): Promise<T> {
  let res: Response;
  try {
    res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          { role: "system", content: system },
          { role: "user", content: user },
        ],
        response_format: { type: "json_object" },
        max_completion_tokens: maxTokens,
        ...(effort ? { reasoning_effort: effort } : {}),
      }),
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch (e) {
    throw new AiError(e instanceof Error && e.name === "TimeoutError" ? "timeout" : "network");
  }

  // 본문을 읽다가 끊기거나(시간 초과) JSON이 아니어도 AiError로 바꾼다. 그래야 화면이 500 대신 약속된 오류를 받는다.
  try {
    if (!res.ok) {
      const body = await res.text();
      // 결제·크레딧 부족은 429 + insufficient_quota로 온다. 요청이 많아서 난 429(rate limit)와 구분한다.
      if (res.status === 402 || /insufficient_quota|billing/i.test(body)) throw new BudgetError(body.slice(0, 200));
      throw new AiError(`http ${res.status}`);
    }
    const data = await res.json();
    const text: unknown = data?.choices?.[0]?.message?.content;
    if (typeof text !== "string" || !text) throw new AiError("empty");
    const parsed: unknown = JSON.parse(text);
    // AI가 null이나 배열을 돌려주면 받는 쪽에서 칸을 읽다 터지므로 객체만 통과시킨다
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) throw new AiError("not an object");
    return parsed as T;
  } catch (e) {
    if (e instanceof BudgetError || e instanceof AiError) throw e;
    throw new AiError(e instanceof Error && e.name === "TimeoutError" ? "timeout" : "invalid response");
  }
}
