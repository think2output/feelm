"use client";

import { useEffect, useRef } from "react";
import type { OrbState } from "./Orb";

// pearl: Figma 시안 그대로(뿌연 유리구 + 라벤더, 밝은 바탕용)
// dusk: 같은 색 구성을 어두운 화면에 맞춰 유리구 속을 맑게 한 것
// amber: 라벤더 자리에 옅은 금색을 넣어 앰버 계열로만 채운 것(어두운 화면용)
export type GlassOrbVariant = "pearl" | "dusk" | "amber";

// 상태마다 재생 속도만 바꾼다. 재생 속도를 바꾸는 방식이라 상태가 바뀌어도 색 덩어리가 튀지 않고 이어진다.
// 도는 속도(spin): 대기에서는 44초에 한 바퀴로 은은하게, 명령 뒤에도 가장 빠를 때 약 16초에 한 바퀴다.
const SPIN: Record<OrbState, number> = { idle: 1, listening: 1.7, thinking: 2.8, speaking: 2.1, still: 0 };
// 색 덩어리가 숨 쉬는 속도(flow): 움직임의 크기는 CSS의 --gorb-e가 정하고, 여기서는 빠르기만 조금 올린다.
const FLOW: Record<OrbState, number> = { idle: 1, listening: 1.25, thinking: 1.6, speaking: 1.35, still: 0 };

const SRC = "/images/orb";

type Props = {
  size: number;
  state?: OrbState;
  variant?: GlassOrbVariant;
  /** 움직임 전체 세기. 1이 기본이고, 낮추면 차분해지고 올리면 활발해진다 */
  gain?: number;
  className?: string;
};

// 유리구 안에서 색 덩어리 다섯 개가 한 방향으로 천천히 도는 오브. 장식이라 스크린리더에는 숨기고, 상태는 화면의 글로 따로 알린다.
// 모양과 움직임은 src/app/glass-orb.css 참고.
export default function GlassOrb({ size, state = "idle", variant = "pearl", gain = 1, className = "" }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    // 모션 줄이기 설정에서는 CSS가 애니메이션을 없애므로 목록이 비어 있다.
    const apply = () =>
      ref.current?.getAnimations({ subtree: true }).forEach((a) => {
        const name = (a as CSSAnimation).animationName;
        if (!name) return; // --gorb-e의 전환(transition)은 건드리지 않는다
        a.updatePlaybackRate(name === "gorb-spin" ? SPIN[state] : FLOW[state]);
      });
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
      data-variant={variant}
      className={`gorb ${className}`}
      style={{ "--gorb-size": `${size}px`, "--gorb-k": size / 208, "--gorb-gain": gain } as React.CSSProperties}
    >
      <span className="gorb-scale">
        <span className="gorb-ball">
          <span className="gorb-field">
            {/* eslint-disable @next/next/no-img-element */}
            <img alt="" src={`${SRC}/warm-glow.svg`} width={184} height={158} className="gorb-blob gorb-warm" />
            <img alt="" src={`${SRC}/amber-current.svg`} width={110} height={120} className="gorb-blob gorb-amber" />
            {variant === "amber" ? (
              <img alt="" src={`${SRC}/soft-gold-current.svg`} width={110} height={98} className="gorb-blob gorb-second" />
            ) : (
              <img alt="" src={`${SRC}/lavender-current.svg`} width={116} height={140} className="gorb-blob gorb-second" />
            )}
            <img alt="" src={`${SRC}/ember-core.svg`} width={70} height={82} className="gorb-blob gorb-ember" />
            <img alt="" src={`${SRC}/soft-gold-current.svg`} width={110} height={98} className="gorb-blob gorb-gold" />
          </span>
          <img alt="" src={`${SRC}/pearlescent-shell.svg`} width={208} height={208} className="gorb-shell" />
          <img alt="" src={`${SRC}/upper-reflection.svg`} width={132} height={82} className="gorb-reflection" />
          {/* eslint-enable @next/next/no-img-element */}
        </span>
      </span>
    </span>
  );
}
