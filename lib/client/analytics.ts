import type { GaEvent } from "@/types/api";

// GA4 이벤트 전송. GA 스크립트(gtag)는 GA 작업 때 app/layout.tsx에 붙인다. 그전에는 아무 일도 하지 않는다.
// ⚠️ 사용자가 쓴 문장은 절대 넣지 않는다. 감정·영화 ID 같은 범주 값만 보낸다.

type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (command: "event", name: string, params?: Params) => void;
  }
}

// 모든 이벤트에 붙는 버전 값. Vercel 환경변수로 바꾼다 (v0 → v1-dev → v1)
const APP_VERSION = process.env.NEXT_PUBLIC_APP_VERSION ?? "v0";

export function track(event: GaEvent, params: Params = {}) {
  if (typeof window === "undefined") return;
  try {
    window.gtag?.("event", event, { ...params, app_version: APP_VERSION });
  } catch {
    // 광고 차단기 등으로 실패해도 화면 동작은 막지 않는다
  }
}
