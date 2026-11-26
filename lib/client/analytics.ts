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

// 모든 이벤트에 붙는 버전 값. Vercel 환경변수로 넣는다 (첫 배포부터 v1, 측정 계획서 2-1)
export const APP_VERSION = process.env.NEXT_PUBLIC_APP_VERSION ?? "v0";

// 팀원 접속 표시를 기억하는 브라우저 저장소 이름. ?team=1로 들어오면 "1"이 저장된다
export const TEAM_KEY = "feelm:team";

// 내 OTT를 기억하는 브라우저 저장소 이름. 값은 OTT ID 배열(JSON)이고, 빈 배열은 "상관없어요"다
export const MY_OTT_KEY = "feelm:my_ott";

/** 고른 OTT를 GA로 보내는 글자 모양으로 바꾼다. 예: "netflix,tving". "상관없어요"는 "any" */
export function ottValue(list: readonly string[]) {
  return list.join(",") || "any";
}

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

/**
 * GA 사용자 속성 my_ott: 이 사용자가 고른 OTT. OTT별로 지표를 나눠 보는 데 쓴다 (설계 문서 Tracking, 측정 계획서 7번).
 * 이벤트에 붙는 값이 아니라 사용자에게 붙는 값이라, 한 번 정하면 그 뒤의 모든 이벤트에 적용된다.
 */
export function setMyOttProperty(list: readonly string[]) {
  if (typeof window === "undefined" || !window.gtag) return;
  try {
    window.gtag("set", "user_properties", { my_ott: ottValue(list) });
  } catch {
    // 실패해도 화면 동작은 막지 않는다
  }
}
