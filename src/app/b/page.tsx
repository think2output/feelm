"use client";

import { useState } from "react";
import Phone from "@/components/Phone";
import { PosterFill } from "@/components/Cards";
import Orb from "@/components/Orb";
import { MoodChip, MoodInput, ReadingTags } from "@/components/MoodParts";
import { moods, movies, READING_TAGS } from "@/data/drafts";
import { useFlow } from "@/hooks/useFlow";

// 포스터가 놓이는 다섯 자리. 0번이 가운데 주인공 자리이고, 나머지는 크기·기울기가 서로 달라 깊이감이 생긴다.
// 좌표는 포스터 영역(390×340) 기준 px.
const SLOTS = [
  { x: 111, y: 34, w: 168, r: 0, o: 1 },
  { x: 18, y: 16, w: 92, r: -6, o: 0.75 },
  { x: 292, y: 6, w: 84, r: 5, o: 0.75 },
  { x: 10, y: 192, w: 88, r: 4, o: 0.75 },
  { x: 284, y: 170, w: 96, r: -5, o: 0.75 },
];

// 처음 자리: 이터널 선샤인이 가운데 (movies의 순서 → 자리 번호)
const START = [1, 2, 0, 3, 4];

// 시안 B · 스틸컷 무대와 큰 마이크
// 홈: 흐린 스틸컷 위에서 큰 마이크가 주인공. 결과: 포스터 5장이 한 화면에 떠 있고, 누른 포스터가 가운데로 온다.
export default function DraftB() {
  const flow = useFlow();
  const { phase } = flow;
  const result = phase === "result";
  const [slotOf, setSlotOf] = useState(START);
  const [saved, setSaved] = useState<string[]>([]);

  const reset = () => {
    setSlotOf(START);
    flow.reset();
  };

  const focusIndex = slotOf.indexOf(0);
  const focus = movies[focusIndex];

  // 누른 포스터와 가운데 포스터가 자리를 맞바꾼다
  const bring = (i: number) =>
    setSlotOf((prev) => {
      const next = [...prev];
      const center = prev.indexOf(0);
      [next[i], next[center]] = [next[center], next[i]];
      return next;
    });

  const label = phase === "listening" ? "듣고 있어요. 누르면 멈춰요" : phase === "thinking" ? "영화를 고르는 중이에요…" : "눌러서 말하기";
  const isSaved = saved.includes(focus.id);

  return (
    <Phone
      onHome={reset}
      backdrop={
        <div aria-hidden className="absolute inset-0 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/drafts/still-eternal-sunshine.png" alt="" className="hero-drift absolute -inset-10 size-[calc(100%+80px)] max-w-none object-cover blur-[14px]" />
          <div className={`absolute inset-0 bg-bg transition-opacity duration-700 ${result ? "opacity-70" : "opacity-50"}`} />
        </div>
      }
    >
      {result ? (
        <>
          <div className="rise mt-4 px-4">
            <ReadingTags tags={READING_TAGS} />
          </div>

          {/* 자리 좌표가 390px 기준이라 폭을 고정하고 가운데에 둔다. 더 좁은 화면에서는 양옆이 같은 만큼 잘린다 */}
          <div className="relative left-1/2 mt-3 h-[340px] w-[390px] shrink-0 -translate-x-1/2">
            <span aria-hidden className="absolute left-[65px] top-[40px] size-[260px] rounded-full bg-ember/12 blur-[70px]" />
            {movies.map((movie, i) => {
              const slot = SLOTS[slotOf[i]];
              const center = slotOf[i] === 0;
              return (
                <button
                  key={movie.id}
                  type="button"
                  onClick={() => bring(i)}
                  aria-pressed={center}
                  aria-label={center ? `${movie.titleKo} (지금 보고 있는 영화)` : `${movie.titleKo} 보기`}
                  className="absolute left-0 top-0 cursor-pointer transition-[transform,width,opacity] duration-700 ease-out-expo motion-reduce:transition-none"
                  style={{ width: slot.w, opacity: slot.o, zIndex: center ? 2 : 1, transform: `translate(${slot.x}px, ${slot.y}px) rotate(${slot.r}deg)` }}
                >
                  <span className="rise block" style={{ "--rise-delay": `${0.1 + i * 0.09}s` } as React.CSSProperties}>
                    <span
                      className="bob block"
                      style={{ "--bob-dur": `${4.4 + (i % 4) * 0.8}s`, "--bob-delay": `${-i * 0.9}s`, "--bob-range": center ? "4px" : "7px" } as React.CSSProperties}
                    >
                      <PosterFill movie={movie} className="aspect-[2/3] w-full overflow-hidden rounded-[14px] shadow-[0_18px_40px_rgb(0_0_0/0.45)]" />
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div key={focus.id} className="rise mt-2 px-6 text-center" aria-live="polite">
            <h2 className="font-serif text-2xl font-semibold leading-8">{focus.titleKo}</h2>
            <p className="mt-1.5 text-xs text-ink-muted">
              {focus.titleEn} · {focus.year}
            </p>
            <p className="mt-3.5 text-sm leading-[23px]">{focus.blurb}</p>
          </div>

          <div className="mt-5 flex items-center justify-center gap-2 px-4">
            <button type="button" className="inline-flex min-h-12 cursor-pointer items-center rounded-full bg-amber px-6 text-base font-semibold text-black transition-colors duration-200 hover:bg-amber-soft">
              보러 가기
            </button>
            <button
              type="button"
              aria-pressed={isSaved}
              onClick={() => setSaved((s) => (isSaved ? s.filter((id) => id !== focus.id) : [...s, focus.id]))}
              className={`inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 text-sm transition-colors duration-200 hover:border-amber/50 hover:text-amber-soft ${
                isSaved ? "border-amber text-amber" : "border-line text-ink"
              }`}
            >
              {isSaved ? "찜했어요" : "찜하기"}
            </button>
          </div>
          <button
            type="button"
            onClick={() => bring((focusIndex + 1) % movies.length)}
            className="mx-auto mb-4 mt-2 inline-flex min-h-12 shrink-0 cursor-pointer items-center rounded-full px-4 text-base text-ink-muted transition-colors duration-200 hover:text-ink"
          >
            다른 영화 추천받기
          </button>
        </>
      ) : (
        <>
          <div className="px-6 pt-8">
            <p className="text-xs font-medium text-amber-soft">오늘의 마음</p>
            <h1 className="mt-2 font-serif text-4xl font-semibold leading-10">
              오늘,
              <br />
              어떤 하루였나요?
            </h1>
            <p className="mt-3 text-sm leading-5 text-ink-muted">말하면 지금 마음에 어울리는 영화를 골라 드릴게요.</p>
          </div>

          <p id="b-mood-hint" className="mt-9 px-6 text-xs text-ink-muted">
            말로 꺼내기 어렵다면
          </p>
          {/* 감정 칩은 한 줄로 두고 옆으로 밀어서 본다 */}
          <ul aria-labelledby="b-mood-hint" className="no-scrollbar mt-2.5 flex shrink-0 gap-2 overflow-x-auto px-6">
            {moods.map((mood) => (
              <li key={mood.id} className="shrink-0">
                <MoodChip mood={mood} onPick={(m) => flow.ask(m.label)} disabled={phase !== "home"} />
              </li>
            ))}
          </ul>

          <div className="flex min-h-[230px] flex-1 flex-col items-center justify-center gap-9">
            {/* 마이크 대신 오브가 말하기 버튼이다. 누르면 듣기 시작하고, 듣는 중에는 둘레에 빨간 고리가 퍼진다 */}
            <span className="relative grid size-[120px] place-items-center">
              {phase === "listening" && (
                <>
                  <span aria-hidden className="mic-ring absolute inset-0 rounded-full border border-rec" />
                  <span aria-hidden data-delay="1" className="mic-ring absolute inset-0 rounded-full border border-rec" />
                </>
              )}
              <button
                type="button"
                onClick={flow.toggleMic}
                disabled={flow.busy}
                aria-pressed={phase === "listening"}
                aria-label={phase === "listening" ? "듣는 중이에요. 누르면 멈춰요" : "눌러서 말하기"}
                className="relative grid size-full cursor-pointer place-items-center rounded-full transition-transform duration-200 active:scale-[0.94] disabled:cursor-wait"
              >
                <Orb size={120} state={phase === "listening" ? "listening" : phase === "thinking" ? "thinking" : "idle"} />
              </button>
            </span>
            <p role="status" className="text-sm font-medium">
              {label}
            </p>
          </div>

          {/* 글로 적고 싶은 사람을 위해 입력창은 맨 아래에 남긴다 */}
          <div className="px-4 pb-5">
            <MoodInput flow={flow} />
          </div>
        </>
      )}
    </Phone>
  );
}
