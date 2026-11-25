"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Orb, { type OrbState } from "@/components/Orb";
import Phone from "@/components/Phone";
import { MovieCard } from "@/components/Cards";
import { InputDock, MoodChip, ReadingTags } from "@/components/MoodParts";
import { ANSWER, GREETING, GUIDE_SOFT, moods, movies, READING_TAGS, type Mood } from "@/data/drafts";
import { useFlow } from "@/hooks/useFlow";

const CARD_W = 200;
const STEP = CARD_W + 10; // 카드 한 칸의 간격

// 시안 A · 오브에게 말 걸기
// 홈: 가운데 오브가 말을 기다린다. 결과: 오브가 위로 올라가고 카드 5장이 떠서 흐르며, 가운데로 온 카드가 커진다.
export default function DraftA() {
  const flow = useFlow();
  const { phase } = flow;
  const result = phase === "result";
  const [picked, setPicked] = useState<string | null>(null);

  const orbState: OrbState = phase === "listening" ? "listening" : phase === "thinking" ? "thinking" : result ? "speaking" : "idle";
  const headline = phase === "listening" ? "듣고 있어요.\n편하게 말해 주세요." : phase === "thinking" ? "마음을 읽고 있어요.\n잠시만요." : GREETING;

  const pick = (mood: Mood) => {
    setPicked(mood.id);
    // 칩이 오브 쪽으로 빨려 들어가는 동안 잠깐 기다렸다가 추천을 시작한다
    window.setTimeout(() => flow.ask(mood.label), 420);
  };

  const reset = () => {
    setPicked(null);
    flow.reset();
  };

  return (
    <Phone onHome={reset}>
      {/* 오브: 한 개를 계속 쓰고 크기·자리만 바꿔서, 화면이 바뀌어도 끊기지 않고 이어진다 */}
      <div
        className="relative mx-auto w-40 shrink-0 transition-[height,margin] duration-700 ease-out-expo motion-reduce:transition-none"
        style={{ height: result ? 56 : 160, marginTop: result ? -6 : 80 }}
      >
        <span
          aria-hidden
          className="absolute left-1/2 top-1/2 size-60 rounded-full bg-ember/15 blur-[60px] transition-transform duration-700 ease-out-expo motion-reduce:transition-none"
          style={{ transform: `translate(-50%, -50%) scale(${result ? 0.4 : 1})` }}
        />
        <div
          className="absolute left-1/2 top-1/2 transition-transform duration-700 ease-out-expo motion-reduce:transition-none"
          style={{ transform: `translate(-50%, -50%) scale(${result ? 0.36 : 1})` }}
        >
          <Orb size={120} state={orbState} />
        </div>
      </div>

      {result ? (
        <Result />
      ) : (
        <>
          <p role="status" className="mt-3 whitespace-pre-line px-8 text-center font-serif text-xl leading-7">
            {headline}
          </p>
          <p className="mx-auto mt-3 w-[300px] max-w-full px-2 text-center text-sm leading-5 text-ink-muted">{GUIDE_SOFT}</p>

          <ul aria-label="지금 마음과 가까운 것을 골라 주세요" className="mt-7 flex flex-wrap justify-center gap-2 px-4">
            {moods.map((mood) => {
              const mine = picked === mood.id;
              return (
                <li
                  key={mood.id}
                  className={`transition-[transform,opacity] duration-500 ease-out-expo motion-reduce:transition-none ${
                    picked ? (mine ? "-translate-y-24 scale-50 opacity-0" : "opacity-0") : ""
                  }`}
                >
                  <MoodChip mood={mood} onPick={pick} disabled={phase !== "home" || picked !== null} />
                </li>
              );
            })}
          </ul>

          <div className="mt-auto px-4 pb-5 pt-6">
            <InputDock flow={flow} />
          </div>
        </>
      )}
    </Phone>
  );
}

function Result() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(2);

  // 가운데에서 먼 카드일수록 작고 흐리게. 스크롤 위치로 직접 계산해 손가락을 따라 바로 바뀐다.
  const paint = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    let nearest = 0;
    let best = Infinity;
    Array.from(el.children).forEach((slot, i) => {
      const node = slot as HTMLElement;
      const d = (node.offsetLeft + node.offsetWidth / 2 - center) / STEP;
      const abs = Math.abs(d);
      const scale = Math.max(0.6, 1 - 0.22 * abs);
      // 작아진 만큼 가운데 쪽으로 당겨 붙여, 화면 양옆에 옆 카드가 걸쳐 보이게 한다
      const pull = (-Math.sign(d) * Math.min(abs, 2) * (CARD_W * 0.22)) / 2;
      const inner = node.firstElementChild as HTMLElement;
      inner.style.transform = `translateX(${pull}px) scale(${scale})`;
      inner.style.opacity = String(Math.max(0.35, 1 - 0.3 * abs));
      if (abs < best) {
        best = abs;
        nearest = i;
      }
    });
    setActive(nearest);
  }, []);

  const go = (i: number, smooth = true) => {
    const el = track.current;
    const slot = el?.children[i] as HTMLElement | undefined;
    if (!el || !slot) return;
    el.scrollTo({ left: slot.offsetLeft + slot.offsetWidth / 2 - el.clientWidth / 2, behavior: smooth ? "smooth" : "auto" });
  };

  useEffect(() => {
    go(2, false); // 시안처럼 세 번째 카드에서 시작
    paint();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <p className="rise mt-3 whitespace-pre-line px-8 text-center font-serif text-lg leading-7">{ANSWER}</p>
      <div className="rise mt-3.5 px-4" style={{ "--rise-delay": "0.12s" } as React.CSSProperties}>
        <ReadingTags tags={READING_TAGS} />
      </div>

      <div
        ref={track}
        onScroll={paint}
        role="group"
        aria-label="추천 영화 5편. 옆으로 밀어 보세요"
        className="no-scrollbar mt-4 flex shrink-0 snap-x snap-mandatory gap-2.5 overflow-x-auto overflow-y-clip px-[calc(50%-100px)] py-2"
      >
        {movies.map((movie, i) => (
          <div key={movie.id} className="shrink-0 snap-center">
            <div className="origin-center will-change-transform">
              {/* 차례로 떠오른 뒤, 카드마다 다른 박자로 둥실거린다 */}
              <div className="rise" style={{ "--rise-delay": `${0.25 + i * 0.09}s` } as React.CSSProperties}>
                <div className="bob" style={{ "--bob-dur": `${4.6 + (i % 3) * 0.9}s`, "--bob-delay": `${-i * 1.1}s` } as React.CSSProperties}>
                  <MovieCard movie={movie} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div role="tablist" aria-label="추천 영화 순서" className="mx-auto mt-auto flex shrink-0 pt-2">
        {movies.map((movie, i) => (
          <button
            key={movie.id}
            type="button"
            role="tab"
            aria-selected={active === i}
            aria-label={`${i + 1}번째 ${movie.titleKo}`}
            onClick={() => go(i)}
            className="grid size-11 cursor-pointer place-items-center"
          >
            <span className={`h-1 w-8 rounded-full transition-colors duration-300 ${active === i ? "bg-amber" : "bg-white/25"}`} />
          </button>
        ))}
      </div>
    </>
  );
}
