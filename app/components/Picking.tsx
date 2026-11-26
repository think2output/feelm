"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { copy } from "@/content/copy";
import FeelCard from "./FeelCard";
import { DUMMY_REJECTS, type PickingReject } from "./pickingDummy";

// 카드 다섯 장이 떠 있는 자리: 무대 가운데에서 떨어진 거리(px), 크기, 기울기. 크기와 기울기가 서로 달라 깊이감이 생긴다.
// 마지막 자리(오른쪽 아래)에 최종으로 고를 카드가 놓인다. 처음부터 가운데에 두면 결과가 미리 보이기 때문이다.
const SLOTS = [
  { x: 108, y: -128, s: 0.4, r: 6 },
  { x: -104, y: 112, s: 0.42, r: 5 },
  { x: 0, y: -6, s: 0.5, r: 2 },
  { x: -112, y: -118, s: 0.44, r: -7 },
  { x: 110, y: 104, s: 0.46, r: -5 },
];
const REJECTS = SLOTS.length - 1; // 빠지는 후보 수

// 전체 빠르기 (v1 시안 값). 1이 처음 만든 박자이고, 0.5면 모든 것이 절반 속도로 흐른다.
// 장면의 길이만이 아니라 전환·떠오름·둥실거림·고리까지 같은 비율로 늘려서, 빨라지고 느려지는 곡선의 모양이 그대로 유지된다.
const SPEED = 0.5;
const ms = (base: number) => Math.round(base / SPEED);

const ENTER_MS = ms(1300); // 다섯 장이 떠오르고 나서 첫 장을 들여다보기까지
const FOCUS_MS = ms(380); // 한 장을 들여다보는 시간
const STEP_MS = ms(700); // 한 장을 빼고 다음 장으로 넘어가기까지
const MOVE_MS = ms(750); // 남은 한 장이 가운데로 오는 시간
const SETTLE_MS = ms(1000); // "한 편 골랐어요"를 읽을 시간
const SHIFT_MS = ms(420); // 카드가 커지거나 빠질 때의 전환
const RISE_MS = ms(1000); // 카드 한 장이 서서히 나타나는 시간
const RISE_GAP_MS = ms(120); // 카드 사이의 떠오름 간격
// 나타날 때는 처음에 확 밝아지지 않도록 완만한 곡선을 쓴다 (ease-out-expo는 앞 20% 구간에서 이미 대부분 나타난다)
const RISE_EASE = "cubic-bezier(0.33, 0, 0.4, 1)";
const REASON_MS = ms(350); // 뺀 이유가 떠오르는 시간
const TONE_MS = ms(500); // 문구 색·그림자가 바뀌는 시간
const BURST_MS = ms(1000); // 확정 고리가 퍼지는 시간
const REDUCED_MS = 1400; // 움직임 줄이기 설정에서는 떠다니는 장면을 건너뛰고 고른 한 장만 잠깐 보여 준다

type Props = {
  /** 최종으로 고른 한 편 (서버 응답) */
  title: string;
  posterPath: string;
  onDone: () => void;
};

const cardShadow = "shadow-[0_18px_40px_rgb(0_0_0/0.45)] transition-shadow motion-reduce:transition-none";

// 고르는 과정 연출 (v1 시안): 후보 다섯 장이 한꺼번에 떠올라 둥실거리고, 한 장씩 들여다본 뒤 빠진다.
// 남은 한 장이 가운데로 와서 커지며 확정된다. SPEED 0.5 기준 전체 약 11.7초다.
// ⚠️ 빠지는 후보 넉 장은 지금 더미 데이터(pickingDummy.ts)다. 서버가 후보를 주면 그 값으로 바꾼다.
export default function Picking({ title, posterPath, onDone }: Props) {
  const [focus, setFocus] = useState(-1); // 지금 들여다보는 카드
  const [out, setOut] = useState(0); // 빠진 카드 수 (앞에서부터)
  const [stage, setStage] = useState<"floating" | "moving" | "chosen">("floating");

  // 추천받은 영화와 같은 제목은 후보에서 뺀다 (같은 영화가 두 장 떠 있지 않게)
  const rejects = useMemo<PickingReject[]>(() => DUMMY_REJECTS.filter((r) => r.title !== title).slice(0, REJECTS), [title]);
  const total = rejects.length + 1;

  useEffect(() => {
    const timers: number[] = [];
    const at = (t: number, fn: () => void) => timers.push(window.setTimeout(fn, t));
    const stop = () => timers.forEach((t) => window.clearTimeout(t));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      at(0, () => {
        setOut(REJECTS);
        setStage("chosen");
      });
      at(REDUCED_MS, onDone);
      return stop;
    }

    for (let i = 0; i < REJECTS; i++) {
      const t = ENTER_MS + i * STEP_MS;
      at(t, () => setFocus(i));
      at(t + FOCUS_MS, () => setOut(i + 1));
    }
    const end = ENTER_MS + REJECTS * STEP_MS;
    at(end, () => {
      setFocus(-1);
      setStage("moving");
    });
    at(end + MOVE_MS, () => setStage("chosen"));
    at(end + MOVE_MS + SETTLE_MS, onDone);
    return stop;
  }, [onDone]);

  const reason = focus >= 0 ? rejects[focus] : undefined;

  return (
    <div className="flex flex-1 flex-col items-center px-4 pb-6">
      {/* 스크린리더에는 카드마다 읽지 않고 진행 문구만 알린다 */}
      <p
        role="status"
        className={`mt-3 text-center font-serif text-lg leading-7 transition-colors motion-reduce:transition-none ${stage === "chosen" ? "text-amber-soft" : ""}`}
        style={{ transitionDuration: `${TONE_MS}ms` }}
      >
        {stage === "chosen" ? copy.picking.chosen : copy.picking.comparing(total)}
      </p>

      {/* 자리 좌표가 390px 기준이라 폭을 고정한다. 가운데 정렬은 부모(items-center)가 맡는다 */}
      <div aria-hidden className="relative mt-2 h-[440px] w-[390px] shrink-0">
        {SLOTS.map((slot, i) => {
          const isPick = i === REJECTS;
          const reject = isPick ? undefined : rejects[i];
          if (!isPick && !reject) return null;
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
              key={i}
              className="absolute left-1/2 top-1/2 transition-[transform,opacity,filter] ease-out-expo motion-reduce:transition-none"
              style={{
                transform: `translate(-50%, -50%) translate(${x}px, ${y}px) rotate(${rotate}deg) scale(${scale})`,
                opacity: gone ? 0 : 1,
                filter: gone ? "blur(6px)" : "none",
                zIndex: centered ? 3 : focused ? 2 : 1,
                transitionDuration: `${centered ? MOVE_MS : SHIFT_MS}ms`,
              }}
            >
              {/* 차례로 떠오른 뒤 카드마다 다른 박자로 둥실거린다. 확정되면 제자리에 멈춘다 */}
              <div className="home-rise" style={{ animationDuration: `${RISE_MS}ms`, animationDelay: `${i * RISE_GAP_MS}ms`, animationTimingFunction: RISE_EASE }}>
                <div
                  className={centered ? "" : "home-bob"}
                  style={{ "--bob-dur": `${ms(3600 + (i % 3) * 700)}ms`, "--bob-delay": `${-ms(i * 800)}ms`, "--bob-range": "9px" } as CSSProperties}
                >
                  <div className="relative">
                    {stage === "chosen" && isPick && (
                      <>
                        <span className="home-burst absolute inset-0 rounded-2xl border-2 border-amber" style={{ animationDuration: `${BURST_MS}ms` }} />
                        <span className="home-burst absolute inset-0 rounded-2xl border border-amber-soft" style={{ animationDuration: `${BURST_MS}ms`, animationDelay: `${ms(220)}ms` }} />
                      </>
                    )}
                    {reject ? (
                      <FeelCard
                        title={reject.title}
                        image={reject.image}
                        tint={reject.tint}
                        className={`${cardShadow} ${focused ? "ring-2 ring-amber/70" : ""}`}
                        meta={
                          <p className="text-xs leading-[19.5px] text-ink">
                            {reject.lines[0]}
                            <br />
                            {reject.lines[1]}
                          </p>
                        }
                      />
                    ) : (
                      <FeelCard title={title} posterPath={posterPath} className={`${cardShadow} ${stage === "chosen" ? "home-chosen [view-transition-name:home-pick]" : ""}`} />
                    )}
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
          <p key={focus} className="home-rise text-sm leading-relaxed text-ink-muted" style={{ animationDuration: `${REASON_MS}ms` }}>
            <span className="text-ink">〈{reason.title}〉</span> {reason.reason}
          </p>
        )}
      </div>
    </div>
  );
}
