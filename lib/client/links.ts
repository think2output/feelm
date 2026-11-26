// 화면이 사이트 밖으로 내보내는 주소를 모아 두는 곳.

// "서비스 의견 남기기" 구글폼 (서영, 2026-11-26). 응답은 폼에 연결된 구글 시트에 쌓인다 (설계 문서 1.10.1).
// 사이트 안 팝업에서 받은 값을 이 폼의 제출 주소로 보낸다. 폼의 질문을 바꾸면 아래 칸 이름도 같이 바꿔야 한다.
const OPINION_FORM = "https://docs.google.com/forms/d/e/1FAIpQLSdd25I87_fXTaHrw2hEMiJkEiG_lSiHazlEPy2nD6VXebQ-Gw";

/** 폼을 직접 여는 주소. 팝업에서 보내기에 실패했을 때 대신 안내한다 */
export const OPINION_FORM_URL = `${OPINION_FORM}/viewform`;
/** 폼의 제출 주소 */
export const OPINION_FORM_ACTION = `${OPINION_FORM}/formResponse`;
/** 폼 질문의 칸 이름 (2026-11-26 폼에서 읽어 옴) */
export const OPINION_FORM_FIELDS = {
  score: "entry.548233510", // "FEELM의 영화 추천은 만족스러우셨나요?" 1~5 (필수)
  text: "entry.639963489", // "좋았던 점이나 아쉬웠던 점을 자유롭게 남겨주세요." (선택)
} as const;
