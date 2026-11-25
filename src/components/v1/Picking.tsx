"use client";

import { useEffect, useState } from "react";
import type { Candidate } from "@/data/v1";
import FeelCard from "./FeelCard";

// 카드 다섯 장이 떠 있는 자리: 무대 가운데에서 떨어진 거리(px), 크기, 기울기. 크기와 기울기가 서로 달라 깊이감이 생긴다.
// 마지막 자리(오른쪽 아래)에 최종으로 고를 카드가 놓인다. 처음부터 가운데에 두면 결과가 미리 보이기 때문이다.
const SLOTS = [
  { x: 108, y: -128, s: 0.4, r: 6 },
  { x: -104, y: 112, s: 0.42, r: 5 },
  { x: 0, y: -6, s: 0.5, r: 2 },
  { x: -112, y: -118, s: 0.44, r: -7 },
  { x: 110, y: 104, s: 0.46, r: -5 },
];

const ENTER_MS = 800; // 다섯 장이 떠오르는 시간
const FOCUS_MS = 380; // 한 장을 들여다보는 시간
const STEP_MS = 700; // 한 장을 빼고 다음 장으로 넘어가기까지
const MOVE_MS = 750; // 남은 한 장이 가운데로 오는 시간
const SETTLE_MS = 1000; // "하나 골랐어"를 읽을 시간

type Props = {
  /** 앞의 넉 장은 빠지는 후보, 마지막이 최종으로 고른 한 편이다 */
  lineup: Candidate[];
  onDone: () => void;
};

// 고르는 과정 연출: 후보 다섯 장이 한꺼번에 떠올라 둥실거리고, 한 장씩 들여다본 뒤 빠진다.
// 남은 한 장이 가운데로 와서 커지며 확정된다. 전체 약 5.4초로, 응답이 빨라도 최소 2.5초는 보여 준다는 PRD 조건을 넘는다.
export default function Picking({ lineup, onDone }: Props) {
  const rejects = lineup.length - 1;
  const [focus, setFocus] = useState(-1); // 지금 들여다보는 카드
  const [out, setOut] = useState(0); // 빠진 카드 수 (앞에서부터)
  const [stage, setStage] = useState<"floating" | "moving" | "chosen">("floating");

  useEffect(() => {
    const timers: number[] = [];
    const at = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));
    for (let i = 0; i < rejects; i++) {
      const t = ENTER_MS + i * STEP_MS;
      at(t, () => setFocus(i));
      at(t + FOCUS_MS, () => setOut(i + 1));
    }
    const end = ENTER_MS + rejects * STEP_MS;
    at(end, () => {
      setFocus(-1);
      setStage("moving");
    });
    at(end + MOVE_MS, () => setStage("chosen"));
    at(end + MOVE_MS + SETTLE_MS, onDone);
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [rejects, onDone]);

  const reason = focus >= 0 ? lineup[focus] : null;

  return (
    <div className="flex flex-1 flex-col items-center px-4 pb-6">
      {/* 스크린리더에는 카드마다 읽지 않고 진행 문구만 알린다 */}
      <p role="status" className={`mt-3 text-center font-serif text-lg leading-7 transition-colors duration-500 ${stage === "chosen" ? "text-amber-soft" : ""}`}>
        {stage === "chosen" ? "하나 골랐어" : `후보 ${lineup.length}편을 비교하는 중…`}
      </p>

      {/* 자리 좌표가 390px 기준이라 폭을 고정하고 가운데에 둔다 */}
      <div aria-hidden className="relative left-1/2 mt-2 h-[440px] w-[390px] shrink-0 -translate-x-1/2">
        {lineup.map((movie, i) => {
          const slot = SLOTS[i % SLOTS.length];
          const isPick = i === lineup.length - 1;
          const gone = i < out;
          const focused = i === focus && !gone;
          const centered = isPick && stage !== "floating";

          // 빠지는 카드는 떠 있던 방향으로 조금 더 밀려나며 작아지고 흐려진다
          const x = centered ? 0 : gone ? slot.x * 1.25 : slot.x;
          const y = centered ? 0 : gone ? slot.y * 1.25 + 18 : slot.y;
          const scale = centered ? 1 : gone ? slot.s * 0.72 : focused ? slot.s * 1.16 : slot.s;
          const rotate = centered || focused ? 0 : slot.r;

          return (
            <div
              key={movie.id}
              className="absolute left-1/2 top-1/2 transition-[transform,opacity,filter] ease-out-expo motion-reduce:transition-none"
              style={{
                transform: `translate(-50%, -50%) translate(${x}px, ${y}px) rotate(${rotate}deg) scale(${scale})`,
                opacity: gone ? 0 : 1,
                filter: gone ? "blur(6px)" : "none",
                zIndex: centered ? 3 : focused ? 2 : 1,
                transitionDuration: centered ? `${MOVE_MS}ms` : "420ms",
              }}
            >
              {/* 차례로 떠오른 뒤 카드마다 다른 박자로 둥실거린다. 확정되면 제자리에 멈춘다 */}
              <div className="rise" style={{ "--rise-delay": `${i * 0.09}s` } as React.CSSProperties}>
                <div
                  className={centered ? "" : "bob"}
                  style={{ "--bob-dur": `${3.6 + (i % 3) * 0.7}s`, "--bob-delay": `${-i * 0.8}s`, "--bob-range": "9px" } as React.CSSProperties}
                >
                  <div className="relative">
                    {stage === "chosen" && isPick && (
                      <>
                        <span className="v1-burst absolute inset-0 rounded-2xl border-2 border-amber" />
                        <span data-delay="1" className="v1-burst absolute inset-0 rounded-2xl border border-amber-soft" />
                      </>
                    )}
                    <FeelCard
                      movie={movie}
                      className={`shadow-[0_18px_40px_rgb(0_0_0/0.45)] transition-shadow duration-500 ${focused ? "ring-2 ring-amber/70" : ""} ${stage === "chosen" && isPick ? "v1-chosen" : ""}`}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 뺀 이유: 들여다보는 카드가 바뀔 때마다 떠오른다. 자리를 남겨 두어 문구가 바뀌어도 화면이 밀리지 않는다 */}
      <div aria-hidden className="flex min-h-[60px] w-full max-w-[320px] items-start justify-center text-center">
        {reason && (
          <p key={reason.id} className="rise text-sm leading-relaxed text-ink-muted" style={{ animationDuration: "0.35s" }}>
            <span className="text-ink">〈{reason.titleKo}〉</span> {reason.skipReason}
          </p>
        )}
      </div>
    </div>
  );
}
