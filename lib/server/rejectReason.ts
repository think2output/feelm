import "server-only";
import type { OttId } from "@/types/api";

// 고르는 과정 연출과 결과 화면 "고민했던 후보"에서 후보에 붙일 뺀 이유.
// AI는 OTT를 확인하기 전에 skip_reason을 미리 써 둔다. 그래서 실제로는 고른 OTT에 없어서 빠진 후보인데
// "오늘 기분엔 무거워요"처럼 엉뚱한 이유가 보일 수 있었다. 이 경우만 실제 이유로 바꾼다.
// "상관없어요"(my_ott가 빈 배열)면 OTT로 거르지 않으니 AI 이유를 그대로 쓴다.
// 추천작도 고른 OTT에 없으면(다른 OTT로 넓힌 경우) OTT는 뺀 이유가 아니므로 AI 이유를 그대로 쓴다.
// 이때 바꾸면 결과 화면에서 "추천작도 고른 OTT에 없잖아?"로 앞뒤가 안 맞는다(민주 요청 2, 11/27).
export const NOT_ON_MY_OTT = "고른 OTT에는 없어요";

export function rejectReason(skipReason: string, providers: { id: OttId }[], myOtt: OttId[], chosenOnMyOtt = true): string {
  if (myOtt.length === 0 || !chosenOnMyOtt) return skipReason;
  return providers.some((p) => myOtt.includes(p.id)) ? skipReason : NOT_ON_MY_OTT;
}
