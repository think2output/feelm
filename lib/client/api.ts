import type { ApiError, RecommendRequestV0, RecommendResponseV0 } from "@/types/api";

// 화면이 서버와 대화하는 함수들. 화면은 app/api/를 통해서만 서버와 대화한다 (모양의 원본은 types/api.ts).

// 화면은 20초가 지나면 스스로 끊는다 (서버 15초 + 여유). 사용자가 끝없이 기다리지 않게 하려는 것
const CLIENT_TIMEOUT_MS = 20_000;

/** 서버 응답을 못 받았을 때(연결 끊김·JSON이 아님·20초 초과) 화면이 쓰는 값. "다시 시도" 화면으로 간다. */
export type ClientError = ApiError | "network";
export type RecommendResult = Exclude<RecommendResponseV0, { ok: false }> | { ok: false; error: ClientError };

/** 서버 미리 깨우기. 첫 화면이 열릴 때 1번 부르고, 응답은 기다리지 않는다. */
export function warm() {
  void fetch("/api/warm").catch(() => {});
}

/** 추천 요청. 실패해도 예외를 던지지 않고 항상 `{ ok: false, error }` 모양으로 돌려준다. */
export async function requestRecommend(body: RecommendRequestV0): Promise<RecommendResult> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), CLIENT_TIMEOUT_MS);
  try {
    const res = await fetch("/api/recommend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    // HTTP 상태가 아니라 본문의 ok·error 값으로 판단한다
    const data = (await res.json()) as RecommendResponseV0;
    if (typeof data?.ok !== "boolean") return { ok: false, error: "network" };
    return data;
  } catch {
    return { ok: false, error: "network" };
  } finally {
    clearTimeout(timer);
  }
}
