"use client";

import { useEffect, useRef } from "react";

// idle 대기 · listening 듣는 중 · thinking 영화를 찾는 중 · speaking 답하는 중 · still 지난 답변 옆(정지)
export type OrbState = "idle" | "listening" | "thinking" | "speaking" | "still";

// 상태마다 도는 속도만 바꾼다. 재생 속도를 바꾸는 방식이라 상태가 바뀌어도 색 덩어리가 튀지 않고 이어진다.
const RATE: Record<OrbState, number> = { idle: 1, listening: 2.2, thinking: 5, speaking: 2.6, still: 0 };

// AI의 상태를 보여 주는 빛 덩어리. 장식이라 스크린리더에는 숨기고, 상태는 화면의 글로 따로 알린다.
// 모양과 움직임은 globals.css의 .orb 참고.
export default function Orb({ size, state = "idle", className = "" }: { size: number; state?: OrbState; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    // 모션 줄이기 설정에서는 CSS가 애니메이션을 없애므로 목록이 비어 있다.
    const apply = () => ref.current?.getAnimations({ subtree: true }).forEach((a) => a.updatePlaybackRate(RATE[state]));
    apply();
    // 막 그려진 오브는 애니메이션이 아직 시작되지 않았을 수 있어 다음 프레임에 한 번 더 적용한다
    const frame = requestAnimationFrame(apply);
    return () => cancelAnimationFrame(frame);
  }, [state]);

  return (
    <span
      ref={ref}
      aria-hidden
      data-state={state}
      className={`orb ${className}`}
      style={{ "--orb-size": `${size}px` } as React.CSSProperties}
    >
      <span className="orb-body">
        <span className="orb-layer" />
        <span className="orb-layer" />
        <span className="orb-layer" />
      </span>
    </span>
  );
}
