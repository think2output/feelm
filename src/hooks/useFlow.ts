"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { EXAMPLE_INPUT } from "@/data/drafts";

// home 대기 → listening 듣는 중 → thinking 영화를 찾는 중 → result 결과
export type Phase = "home" | "listening" | "thinking" | "result";

const THINKING_MS = 1800;
const LISTENING_MS = 3200;

// 시안의 화면 흐름만 흉내 낸다. 추천 API·음성 인식과 연결하지 않았다:
// 무엇을 입력해도 같은 예시 결과가 나오고, 마이크는 잠시 뒤 예시 문장을 말한 것으로 넘어간다.
export function useFlow() {
  const [phase, setPhase] = useState<Phase>("home");
  const [said, setSaid] = useState("");
  const timer = useRef<number | undefined>(undefined);

  const clear = () => window.clearTimeout(timer.current);

  const ask = useCallback((text: string) => {
    const value = text.trim();
    if (!value) return;
    clear();
    setSaid(value);
    setPhase("thinking");
    timer.current = window.setTimeout(() => setPhase("result"), THINKING_MS);
  }, []);

  const toggleMic = useCallback(() => {
    clear();
    setPhase((p) => {
      if (p === "listening") {
        // 다시 누르면 듣기를 멈추고 바로 찾는다
        setSaid(EXAMPLE_INPUT);
        timer.current = window.setTimeout(() => setPhase("result"), THINKING_MS);
        return "thinking";
      }
      if (p !== "home") return p;
      timer.current = window.setTimeout(() => ask(EXAMPLE_INPUT), LISTENING_MS);
      return "listening";
    });
  }, [ask]);

  const reset = useCallback(() => {
    clear();
    setSaid("");
    setPhase("home");
  }, []);

  useEffect(() => clear, []);

  return { phase, said, ask, toggleMic, reset, busy: phase === "thinking" };
}

export type Flow = ReturnType<typeof useFlow>;
