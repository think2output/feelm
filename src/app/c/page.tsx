"use client";

import { useEffect, useRef, useState } from "react";
import Orb from "@/components/Orb";
import Phone from "@/components/Phone";
import { CoverCard } from "@/components/Cards";
import { InputDock, MoodChip } from "@/components/MoodParts";
import { ANSWER, coverMovies, moods, type Mood } from "@/data/drafts";
import { useFlow } from "@/hooks/useFlow";

// 감정 칩이 떠 있는 자리(칩 영역 기준 px)와 기울기·크기·표류 방향. 서로 부딪히지 않게 영역을 나눴다.
const FLOAT = [
  { x: 28, y: 32, r: 5, s: 1.12, dx: 10, dy: -12, dur: 9 },
  { x: 216, y: 100, r: -4, s: 1, dx: -9, dy: 10, dur: 11 },
  { x: 52, y: 172, r: -3, s: 0.92, dx: 12, dy: 8, dur: 8 },
  { x: 188, y: 246, r: 4, s: 1.12, dx: -10, dy: -9, dur: 10 },
  { x: 70, y: 336, r: -5, s: 1, dx: 9, dy: 11, dur: 12 },
];

// 시안 C · 떠다니는 감정과 흐르는 카드 띠
// 홈: 감정 칩 5개가 떠다닌다. 결과: 고른 말이 말풍선으로 남고, 그 아래로 카드 띠가 천천히 흐른다.
export default function DraftC() {
  const flow = useFlow();
  const { phase } = flow;
  const [picked, setPicked] = useState<string | null>(null);

  const pick = (mood: Mood) => {
    setPicked(mood.id);
    // 고른 칩이 커지고 나머지가 흩어지는 동안 잠깐 기다렸다가 추천을 시작한다
    window.setTimeout(() => flow.ask(mood.label), 520);
  };

  const reset = () => {
    setPicked(null);
    flow.reset();
  };

  if (phase === "result") {
    return (
      <Phone onHome={reset}>
        <div className="rise flex justify-end px-4 pt-4">
          <p className="max-w-[80%] rounded-3xl rounded-br-lg bg-surface-2 px-4 py-3.5 text-sm leading-5">{flow.said}</p>
        </div>
        <div className="rise mt-5 flex items-center gap-3 px-4" style={{ "--rise-delay": "0.15s" } as React.CSSProperties}>
          <Orb size={32} state="speaking" />
          <p className="text-sm leading-[23px]">{ANSWER.replace("\n", " ")}</p>
        </div>
        <p className="rise mt-6 px-4 text-xs text-ink-muted" style={{ "--rise-delay": "0.25s" } as React.CSSProperties}>
          {coverMovies.length}편을 골랐어요 · 옆으로 밀어 보세요
        </p>

        <div className="rise mt-10 shrink-0" style={{ "--rise-delay": "0.35s" } as React.CSSProperties}>
          <Ribbon />
        </div>

        <button
          type="button"
          onClick={reset}
          className="mx-auto mt-auto inline-flex min-h-12 shrink-0 cursor-pointer items-center rounded-full px-4 pt-4 text-base text-ink-muted transition-colors duration-200 hover:text-ink"
        >
          다른 영화 추천받기
        </button>
        <div className="px-4 pb-5 pt-2">
          <InputDock flow={flow} />
        </div>
      </Phone>
    );
  }

  return (
    <Phone onHome={reset}>
      <div className="px-6 pt-6">
        <p className="text-xs font-medium text-amber-soft">오늘의 마음</p>
        <h1 className="mt-2 font-serif text-2xl font-semibold leading-8">
          {phase === "thinking" ? (
            <>
              마음을 읽고 있어요.
              <br />
              잠시만요.
            </>
          ) : phase === "listening" ? (
            <>
              듣고 있어요.
              <br />
              편하게 말해 주세요.
            </>
          ) : (
            <>
              지금 마음에 가까운 걸
              <br />
              건드려 보세요
            </>
          )}
        </h1>
        <p className="mt-2.5 text-sm leading-5 text-ink-muted">고르거나, 아래에 말하거나 적어 주세요.</p>
      </div>

      {/* 자리 좌표가 390px 기준이라 폭을 고정하고 가운데에 둔다 */}
      <div className="relative left-1/2 min-h-[400px] w-[390px] flex-1 -translate-x-1/2">
        <span aria-hidden className="absolute -left-[30px] top-[30px] size-[200px] rounded-full bg-ember/[0.07] blur-[60px]" />
        <span aria-hidden className="absolute left-[210px] top-[170px] size-[240px] rounded-full bg-ember/[0.07] blur-[60px]" />
        <span aria-hidden className="absolute left-[60px] top-[290px] size-[160px] rounded-full bg-ember/[0.07] blur-[60px]" />

        <ul aria-label="지금 마음과 가까운 것을 골라 주세요">
          {moods.map((mood, i) => {
            const f = FLOAT[i];
            const mine = picked === mood.id;
            const gone = phase !== "home" && phase !== "listening" ? !mine : picked !== null && !mine;
            return (
              <li
                key={mood.id}
                className="absolute left-0 top-0 transition-[transform,opacity] duration-700 ease-out-expo motion-reduce:transition-none"
                style={{
                  opacity: gone ? 0 : 1,
                  // 고른 칩은 커지고, 나머지는 떠 있던 방향으로 흩어진다
                  transform: `translate(${f.x + (gone ? f.dx * 5 : 0)}px, ${f.y + (gone ? f.dy * 5 : 0)}px) rotate(${f.r}deg) scale(${mine ? f.s * 1.14 : f.s})`,
                }}
              >
                <div className="drift" style={{ "--dx": `${f.dx}px`, "--dy": `${f.dy}px`, "--drift-dur": `${f.dur}s`, "--drift-delay": `${-i * 1.7}s` } as React.CSSProperties}>
                  <MoodChip mood={mood} onPick={pick} disabled={phase !== "home" || picked !== null} className={mine ? "border-amber/60 bg-amber/10 text-amber-soft disabled:opacity-100" : ""} />
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="px-4 pb-5">
        <InputDock flow={flow} />
      </div>
    </Phone>
  );
}

const SPEED = 0.028; // px/ms. 천천히 왼쪽으로 흐른다

// 카드 띠: 가만히 두면 천천히 흐르고, 손가락·마우스를 대면 멈춰서 직접 밀어 넘길 수 있다.
// 같은 목록을 두 번 이어 붙여 끝없이 이어지는 것처럼 보이게 한다. 움직임 줄이기 설정에서는 흐르지 않는다.
function Ribbon() {
  const ref = useRef<HTMLDivElement>(null);
  const paused = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let last = performance.now();
    let pos = el.scrollLeft;
    const tick = (now: number) => {
      const dt = Math.min(now - last, 50);
      last = now;
      const half = el.scrollWidth / 2;
      if (paused.current) {
        pos = el.scrollLeft; // 직접 민 자리에서 이어서 흐른다
      } else {
        pos += dt * SPEED;
        if (pos >= half) pos -= half;
        el.scrollLeft = pos;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const hold = () => (paused.current = true);
  const release = () => (paused.current = false);

  return (
    <div
      ref={ref}
      role="group"
      aria-label={`추천 영화 ${coverMovies.length}편`}
      onPointerEnter={hold}
      onPointerLeave={release}
      onTouchStart={hold}
      onTouchEnd={release}
      onFocus={hold}
      onBlur={release}
      className="no-scrollbar flex overflow-x-auto overflow-y-clip py-3"
    >
      {[0, 1].map((copy) =>
        coverMovies.map((movie, i) => (
          <div
            key={`${copy}-${movie.id}`}
            aria-hidden={copy === 1 || undefined}
            // 이어 붙인 복사본은 탭 순서와 스크린리더에서 뺀다
            inert={copy === 1 ? true : undefined}
            className="bob mr-7 shrink-0"
            style={{ "--bob-dur": `${5 + (i % 3) * 0.8}s`, "--bob-delay": `${-i * 1.3}s`, "--bob-range": "5px" } as React.CSSProperties}
          >
            <CoverCard movie={movie} />
          </div>
        )),
      )}
    </div>
  );
}
