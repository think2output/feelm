import "server-only";
import { EMOTION_DIRECTIONS, EMOTIONS, type EmotionId, type EmotionSuccess } from "@/types/api";

// 가짜 응답 단계 전용 파일. 실제 AI 감정 읽기가 끝나면 이 파일을 지워요.
// 화면이 감정마다 다른 방향 칩과 "못 읽었을 때" 화면을 확인할 수 있게 문장으로 결과를 고를 수 있어요.
// - "테스트:<감정ID>" (예: 테스트:sad) → 그 감정 + 그 감정의 기본 방향을 짐작한 것으로
// - "테스트:null"·"테스트:timeout"·"테스트:ai_invalid" → 감정을 못 읽은 경우 (emotion·direction_guess 모두 null)
//   실제로도 시간 초과·AI 오류는 오류 코드 대신 null로 보내요
// - 그 밖의 문장 → tired / rest
const MOCK_KEYWORDS = ["지쳤", "피곤", "힘들"]; // 문장에 실제로 들어 있을 때만 keywords로 보내요

export function mockEmotion(text: string): EmotionSuccess {
  const code = /^테스트:(\w+)$/.exec(text.trim())?.[1];
  if (code === "null" || code === "timeout" || code === "ai_invalid") {
    return { ok: true, emotion: null, direction_guess: null, keywords: [] };
  }
  const emotion: EmotionId = EMOTIONS.includes(code as EmotionId) ? (code as EmotionId) : "tired";
  return {
    ok: true,
    emotion,
    direction_guess: EMOTION_DIRECTIONS[emotion].default,
    keywords: MOCK_KEYWORDS.filter((w) => text.includes(w)),
  };
}
