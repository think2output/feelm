import type { GaEvent } from "@/types/api";

// GA4 이벤트 전송. GA 스크립트(gtag)는 app/components/GoogleAnalytics.tsx가 붙인다.
// 스크립트가 없을 때(개발 중, 광고 차단기)는 아무 일도 하지 않는다.
// ⚠️ 사용자가 쓴 문장은 절대 넣지 않는다. 감정·영화 ID 같은 범주 값만 보낸다.

type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

// GA 측정 ID. 사이트 코드에 들어가는 공개 값이다 (측정 계획서 1번)
export const GA_ID = "G-F2W9KPMLXT";

// 모든 이벤트에 붙는 버전 값. Vercel 환경변수로 바꾼다 (v0 → v1-dev → v1)
export const APP_VERSION = process.env.NEXT_PUBLIC_APP_VERSION ?? "v0";

// 팀원 접속 표시를 기억하는 브라우저 저장소 이름. ?team=1로 들어오면 "1"이 저장된다
export const TEAM_KEY = "feelm:team";

function isInternal() {
  try {
    return window.localStorage.getItem(TEAM_KEY) === "1";
  } catch {
    return false; // 저장소를 못 쓰는 브라우저(사생활 보호 모드 등)
  }
}

export function track(event: GaEvent, params: Params = {}) {
  if (typeof window === "undefined" || !window.gtag) return;
  try {
    const sent: Record<string, string | number> = { app_version: APP_VERSION };
    if (isInternal()) sent.traffic_type = "internal";
    for (const [key, value] of Object.entries(params)) {
      if (value === undefined) continue;
      // 참·거짓 값은 "true"/"false" 글자로 통일한다 (측정 계획서 3번)
      sent[key] = typeof value === "boolean" ? String(value) : value;
    }
    window.gtag("event", event, sent);
  } catch {
    // 광고 차단기 등으로 실패해도 화면 동작은 막지 않는다
  }
}
