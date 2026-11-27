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

// 전체 빠르기. 1이 처음 만든 박자이고, 0.5면 모든 것이 절반 속도로 흐른다.
// 장면의 길이만이 아니라 전환·떠오름·둥실거림·고리까지 같은 비율로 늘려서, 빨라지고 느려지는 곡선의 모양이 그대로 유지된다.
// (시간이 2배가 되면 같은 거리를 가는 가속은 1/4이 된다.)
const SPEED = 0.5;
const ms = (base: number) => Math.round(base / SPEED);

const ENTER_MS = ms(1300); // 다섯 장이 떠오르고 나서 첫 장을 들여다보기까지
const FOCUS_MS = ms(380); // 한 장을 들여다보는 시간
// 중-7(QA 11/27, 우현 #27 "탈락 이유가 너무 빨리 지나가서 못 읽어요"):
// 전에는 한 장에 1.4초로 모두 같았다. 이제 뺀 이유의 길이에 맞춰 읽을 시간을 준다.
// 한글을 소리 내지 않고 읽는 속도를 1초에 15자 안팎으로 보고(1자 ≈ 70ms), 눈이 문장을 찾는 시간 1.2초를 더한다.
// 너무 짧은 문장도 2.6초는 두고, 긴 문장도 4.2초를 넘기지 않는다(연출 전체가 너무 길어지지 않게).
const READ_BASE_MS = 1200;
const READ_PER_CHAR_MS = 70;
const READ_MIN_MS = 2600;
const READ_MAX_MS = 4200;
const readMs = (text: string) => Math.min(READ_MAX_MS, Math.max(READ_MIN_MS, READ_BASE_MS + text.length * READ_PER_CHAR_MS));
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

type Props = {
  /** 앞의 넉 장은 빠지는 후보, 마지막이 최종으로 고른 한 편이다 */
  lineup: Candidate[];
  onDone: () => void;
};

// 고르는 과정 연출: 후보 다섯 장이 한꺼번에 떠올라 둥실거리고, 한 장씩 들여다본 뒤 빠진다.
// 남은 한 장이 가운데로 와서 커지며 확정된다. 뺀 이유를 읽을 시간을 주면서 전체가 약 11.7초에서 약 17초로 늘었다.
// 그래서 아래에 "결과 바로 볼게요"를 두어, 기다리기 싫은 사람은 언제든 결과로 넘어갈 수 있다.
export default function Picking({ lineup, onDone }: Props) {
  const rejects = lineup.length - 1;
  const [focus, setFocus] = useState(-1); // 지금 들여다보는 카드
  const [out, setOut] = useState(0); // 빠진 카드 수 (앞에서부터)
  const [stage, setStage] = useState<"floating" | "moving" | "chosen">("floating");

  useEffect(() => {
    const timers: number[] = [];
    const at = (t: number, fn: () => void) => timers.push(window.setTimeout(fn, t));
    let t = ENTER_MS;
    for (let i = 0; i < rejects; i++) {
      const start = t;
      at(start, () => setFocus(i));
      at(start + FOCUS_MS, () => setOut(i + 1));
      t += readMs(lineup[i].skipReason); // 이유를 다 읽을 때까지 다음 카드로 넘어가지 않는다
    }
    const end = t;
    at(end, () => {
      setFocus(-1);
      setStage("moving");
    });
    at(end + MOVE_MS, () => setStage("chosen"));
    at(end + MOVE_MS + SETTLE_MS, onDone);
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [rejects, lineup, onDone]);

  const reason = focus >= 0 ? lineup[focus] : null;

  return (
    <div className="flex flex-1 flex-col items-center px-4 pb-6">
      {/* 스크린리더에는 카드마다 읽지 않고 진행 문구만 알린다 */}
      <p
        role="status"
        className={`mt-3 text-center font-serif text-lg leading-7 transition-colors motion-reduce:transition-none ${stage === "chosen" ? "text-amber-soft" : ""}`}
        style={{ transitionDuration: `${TONE_MS}ms` }}
      >
        {stage === "chosen" ? "한 편 골랐어요" : `후보 ${lineup.length}편을 비교하고 있어요…`}
      </p>

      {/* 자리 좌표가 390px 기준이라 폭을 고정한다. 가운데 정렬은 부모(items-center)가 맡는다 */}
      <div aria-hidden className="relative mt-2 h-[440px] w-[390px] shrink-0">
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
              className="absolute left-1/2 top-1/2 transition-[transform,opacity,filter] motion-reduce:transition-none"
              style={{
                transform: `translate(-50%, -50%) translate(${x}px, ${y}px) rotate(${rotate}deg) scale(${scale})`,
                opacity: gone ? 0 : 1,
                filter: gone ? "blur(6px)" : "none",
                zIndex: centered ? 3 : focused ? 2 : 1,
                transitionDuration: `${centered ? MOVE_MS : SHIFT_MS}ms`,
                // 빠지는 카드는 나가는 곡선, 커지거나 가운데로 오는 카드는 잔향 곡선
                transitionTimingFunction: gone ? "var(--ease-exit)" : "var(--ease-linger)",
              }}
            >
              {/* 차례로 떠오른 뒤 카드마다 다른 박자로 둥실거린다. 확정되면 제자리에 멈춘다 */}
              <div className="rise" style={{ animationDuration: `${RISE_MS}ms`, animationDelay: `${i * RISE_GAP_MS}ms`, animationTimingFunction: RISE_EASE }}>
                <div
                  className={centered ? "" : "bob"}
                  style={{ "--bob-dur": `${ms(3600 + (i % 3) * 700)}ms`, "--bob-delay": `${-ms(i * 800)}ms`, "--bob-range": "9px" } as React.CSSProperties}
                >
                  <div className="relative">
                    {stage === "chosen" && isPick && (
                      <>
                        <span className="v1-burst absolute inset-0 rounded-2xl border-2 border-amber" style={{ animationDuration: `${BURST_MS}ms` }} />
                        <span className="v1-burst absolute inset-0 rounded-2xl border border-amber-soft" style={{ animationDuration: `${BURST_MS}ms`, animationDelay: `${ms(220)}ms` }} />
                      </>
                    )}
                    <FeelCard
                      movie={movie}
                      className={`shadow-[0_18px_40px_rgb(0_0_0/0.45)] transition-shadow motion-reduce:transition-none ${focused ? "ring-2 ring-amber/70" : ""} ${stage === "chosen" && isPick ? "v1-chosen [view-transition-name:v1-pick]" : ""}`}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 뺀 이유: 들여다보는 카드가 바뀔 때마다 떠오른다. 자리를 남겨 두어 문구가 바뀌어도 화면이 밀리지 않는다.
          중-7: 글자를 한 단계 키우고(14→15px) 본문 색을 밝게 해서 빨리 읽히게 했다.
          아래 얇은 막대가 다음 카드로 넘어갈 때까지 줄어들어, 얼마나 더 머무는지 보인다 */}
      <div aria-hidden className="flex min-h-[84px] w-full max-w-[320px] flex-col items-center text-center">
        {reason && (
          <div key={reason.id} className="rise flex w-full flex-col items-center" style={{ animationDuration: `${REASON_MS}ms` }}>
            <p className="text-[15px] leading-relaxed text-ink/90">
              <span className="font-semibold text-ink">〈{reason.titleKo}〉</span> {reason.skipReason}
            </p>
            <span className="mt-2 block h-0.5 w-16 overflow-hidden rounded-full bg-white/10">
              <span className="v1-read block h-full w-full rounded-full bg-amber/70" style={{ "--read-ms": `${readMs(reason.skipReason)}ms` } as React.CSSProperties} />
            </span>
          </div>
        )}
      </div>

      {/* 연출이 길어진 만큼, 기다리기 싫으면 바로 결과로 갈 수 있다. 뺀 이유는 결과 화면 "다른 후보도 고민했어요"에서 다시 볼 수 있다 */}
      {stage === "floating" && (
        <button type="button" onClick={onDone} className="mt-auto min-h-11 cursor-pointer px-3 text-xs text-ink-muted underline underline-offset-4 hover:text-ink">
          결과 바로 볼게요
        </button>
      )}
    </div>
  );
}
