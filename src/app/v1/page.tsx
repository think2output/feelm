"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import Orb, { type OrbState } from "@/components/Orb";
import Picking from "@/components/v1/Picking";
import Result from "@/components/v1/Result";
import { AFTER_MOODS, CANDIDATES, EXAMPLE_CHIPS, INPUT_MAX, readEmotion } from "@/data/v1";

// input 입력 → reading 읽는 중 → direction 방향 한 번 묻기 → picking 고르는 과정 → result 결과(1편) → review 보고 나니 어때?
type Phase = "input" | "reading" | "direction" | "picking" | "result" | "review";

const READING_MS = 1500;
const LINEUP = 5; // 과정 연출에서 지나가는 카드 수(마지막 1장이 추천)

const chip = (on: boolean) =>
  `flex min-h-11 shrink-0 cursor-pointer items-center rounded-full border px-3.5 text-sm transition-colors duration-200 active:scale-[0.97] ${
    on ? "border-amber bg-amber/10 text-amber-soft" : "border-white/15 bg-surface/70 text-ink hover:border-amber/50 hover:text-amber-soft"
  }`;

// PRD v1 흐름 시안. 시안 A(가운데 오브)에서 출발했고, 추천은 딱 1편이다.
// 예시 데이터로 화면 흐름만 보여 준다: 무엇을 입력해도 같은 후보에서 고르고, 서버·AI·GA와 연결하지 않았다.
export default function DraftV1() {
  const [phase, setPhase] = useState<Phase>("input");
  const [draft, setDraft] = useState("");
  const [said, setSaid] = useState("");
  const [direction, setDirection] = useState("");
  const [shown, setShown] = useState<string[]>([]); // 이번 방문에서 이미 추천한 영화
  const [pickId, setPickId] = useState(CANDIDATES[0].id);
  const [afterMood, setAfterMood] = useState<string | null>(null);
  const [reviewDone, setReviewDone] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const read = useMemo(() => readEmotion(said), [said]);
  const pick = CANDIDATES.find((c) => c.id === pickId) ?? CANDIDATES[0];
  // 지나가는 카드: 고른 영화를 뺀 나머지에서 앞의 넉 장 → 마지막에 고른 한 장
  const lineup = useMemo(() => [...CANDIDATES.filter((c) => c.id !== pickId).slice(0, LINEUP - 1), pick], [pickId, pick]);
  const considered = lineup.slice(0, 3);

  const send = (text: string) => {
    const value = text.trim().slice(0, INPUT_MAX);
    if (!value) return;
    setSaid(value);
    setDraft("");
    setShown([]);
    setPickId(CANDIDATES[0].id);
    setPhase("reading");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setPhase("direction"), READING_MS);
  };

  const choose = (dir: string) => {
    setDirection(dir);
    setPhase("picking");
  };

  const toResult = useCallback(() => {
    setShown((s) => (s.includes(pickId) ? s : [...s, pickId]));
    setPhase("result");
  }, [pickId]);

  // 다시 추천받기: 같은 감정·같은 방향으로, 이미 보여 준 영화는 빼고 다시 고른다 (방향은 다시 묻지 않는다)
  const retry = () => {
    const next = CANDIDATES.find((c) => !shown.includes(c.id) && c.id !== pickId) ?? CANDIDATES[0];
    setPickId(next.id);
    setPhase("picking");
  };

  const reset = () => {
    window.clearTimeout(timer.current);
    setPhase("input");
    setSaid("");
    setDirection("");
    setAfterMood(null);
    setReviewDone(false);
  };

  const big = phase === "input" || phase === "reading" || phase === "direction";
  const orbState: OrbState = phase === "reading" || phase === "picking" ? "thinking" : phase === "direction" ? "speaking" : "idle";

  return (
    <div className="grid min-h-dvh grid-cols-[minmax(0,1fr)] place-items-center bg-surface sm:py-6">
      <div className="relative flex h-dvh w-full min-w-0 flex-col overflow-clip bg-bg sm:h-[844px] sm:max-h-[calc(100dvh-48px)] sm:w-[390px] sm:rounded-3xl sm:ring-1 sm:ring-line">
        <header className="flex h-[68px] shrink-0 items-center gap-3 px-4">
          {/* 로고는 심벌만 쓴다(옆의 글자 없음). 누르면 처음 화면으로 돌아간다 */}
          <button type="button" onClick={reset} aria-label="FEELM 처음으로" className="grid size-11 cursor-pointer place-items-center rounded-xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo/feelm-symbol.svg" width={180} height={230} alt="" draggable={false} className="h-8 w-auto" />
          </button>
        </header>

        <main className="no-scrollbar relative flex min-h-0 flex-1 flex-col overflow-y-auto overflow-x-clip">
          {/* 오브: 한 개를 계속 쓰고 크기·자리만 바꿔서, 화면이 바뀌어도 끊기지 않고 이어진다 */}
          {phase !== "result" && phase !== "review" && (
            <div
              className="relative mx-auto w-40 shrink-0 transition-[height,margin] duration-700 ease-out-expo motion-reduce:transition-none"
              style={{ height: big ? 132 : 48, marginTop: big ? (phase === "input" ? 36 : 12) : 0 }}
            >
              <span
                aria-hidden
                className="absolute left-1/2 top-1/2 size-56 rounded-full bg-ember/15 blur-[60px] transition-transform duration-700 ease-out-expo motion-reduce:transition-none"
                style={{ transform: `translate(-50%, -50%) scale(${big ? 1 : 0.35})` }}
              />
              <div className="absolute left-1/2 top-1/2 transition-transform duration-700 ease-out-expo motion-reduce:transition-none" style={{ transform: `translate(-50%, -50%) scale(${big ? 1 : 0.34})` }}>
                <Orb size={112} state={orbState} />
              </div>
            </div>
          )}

          {phase === "input" && (
            <>
              <h1 className="mt-4 whitespace-pre-line px-8 text-center font-serif text-xl leading-7">{"오늘 어떤 하루였어?\n딱 한 편만 골라 줄게."}</h1>
              <p className="mx-auto mt-3 max-w-[300px] px-2 text-center text-sm leading-5 text-ink-muted">지금 마음을 한 줄로 적거나, 아래에서 골라 줘.</p>

              <ul aria-label="예시" className="mt-6 flex flex-wrap justify-center gap-2 px-4">
                {EXAMPLE_CHIPS.map((label) => (
                  <li key={label}>
                    <button type="button" onClick={() => send(label)} className={chip(false)}>
                      {label}
                    </button>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-col gap-3 px-4 pb-5 pt-6">
                <form
                  className="relative"
                  onSubmit={(e) => {
                    e.preventDefault();
                    send(draft);
                  }}
                >
                  <label>
                    <span className="sr-only">지금 마음을 한 줄로 적어 줘</span>
                    <input
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      maxLength={INPUT_MAX}
                      placeholder="예) 오늘 회사에서 혼나서 너무 지쳤어"
                      className="h-14 w-full rounded-full border border-white/25 bg-surface/80 pl-6 pr-14 text-base text-ink backdrop-blur-md transition-colors duration-300 placeholder:text-ink-muted focus:border-amber/60"
                    />
                  </label>
                  <button
                    type="submit"
                    aria-label="보내기"
                    disabled={!draft.trim()}
                    className="absolute right-1.5 top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-amber text-black transition-[background-color,opacity] duration-200 hover:bg-amber-soft disabled:cursor-default disabled:bg-transparent disabled:text-ink-muted"
                  >
                    <ArrowRight size={18} aria-hidden />
                  </button>
                </form>
                <p className="text-center text-[11px] leading-relaxed text-ink-muted">입력한 문장은 추천을 위해 AI(OpenAI)로 보내지고, 우리 서버에는 저장하지 않아요.</p>
              </div>
            </>
          )}

          {(phase === "reading" || phase === "direction") && (
            <div className="flex flex-1 flex-col px-4 pb-6">
              {/* 사용자가 한 말. 읽은 감정 단어에는 밑줄을 긋는다 */}
              <p className="mx-auto mt-4 max-w-[320px] text-center text-base leading-relaxed text-ink-muted">
                “<Underlined text={said} words={phase === "direction" ? read.keywords : []} />”
              </p>

              {phase === "reading" ? (
                <p role="status" className="mt-5 text-center font-serif text-lg leading-7">
                  네 이야기 다시 읽는 중…
                </p>
              ) : (
                <>
                  <div className="rise mt-5 text-center">
                    <p className="font-serif text-xl leading-8">
                      지금 <span className="text-amber-soft">{read.emotion.adjective}</span> 마음이구나.
                    </p>
                    <p id="dir-q" className="mt-1 text-sm text-ink-muted">
                      지금은 어떤 영화가 필요해?
                    </p>
                  </div>

                  <ul aria-labelledby="dir-q" className="mt-6 flex flex-col items-stretch gap-2">
                    {read.emotion.directions.map((dir, i) => (
                      <li key={dir} className="rise" style={{ "--rise-delay": `${0.08 + i * 0.06}s` } as React.CSSProperties}>
                        {/* AI가 문장에서 짐작한 방향은 미리 강조해 둔다. 맞아도 한 번은 묻는다 */}
                        <button type="button" onClick={() => choose(dir)} className={`${chip(read.guess === dir)} w-full justify-center`}>
                          {dir}
                        </button>
                      </li>
                    ))}
                    <li className="rise" style={{ "--rise-delay": `${0.08 + read.emotion.directions.length * 0.06}s` } as React.CSSProperties}>
                      <button type="button" onClick={() => choose(read.guess ?? read.emotion.fallback)} className="flex min-h-11 w-full cursor-pointer items-center justify-center rounded-full text-sm text-ink-muted transition-colors duration-200 hover:text-ink">
                        그냥 골라줘
                      </button>
                    </li>
                  </ul>

                  <button type="button" onClick={reset} className="mx-auto mt-auto min-h-11 cursor-pointer px-3 text-xs text-ink-muted underline underline-offset-4 hover:text-ink">
                    이 감정이 아니야
                  </button>
                </>
              )}
            </div>
          )}

          {phase === "picking" && <Picking key={pickId} lineup={lineup} onDone={toResult} />}

          {phase === "result" && (
            <Result key={pickId} movie={pick} considered={considered} direction={direction} adjective={read.emotion.adjective} onRetry={retry} onWatched={() => setPhase("review")} />
          )}

          {phase === "review" && (
            <div className="flex flex-1 flex-col items-center px-4 pb-6 pt-6 text-center">
              <Orb size={72} state={reviewDone ? "still" : "idle"} />
              {reviewDone ? (
                <>
                  <p role="status" className="mt-6 font-serif text-xl leading-8">
                    알려줘서 고마워.
                    <br />
                    다음 추천에 잘 쓸게.
                  </p>
                  <button type="button" onClick={reset} className={`${chip(false)} mt-8`}>
                    처음으로
                  </button>
                </>
              ) : (
                <>
                  <p className="mt-6 text-sm text-ink-muted">〈{pick.titleKo}〉</p>
                  <h1 id="review-q" className="mt-1 font-serif text-xl leading-8">
                    보고 나니 기분이 어때?
                  </h1>
                  <ul aria-labelledby="review-q" className="mt-6 flex w-full flex-col gap-2">
                    {AFTER_MOODS.map((m) => (
                      <li key={m}>
                        <button type="button" aria-pressed={afterMood === m} onClick={() => setAfterMood(m)} className={`${chip(afterMood === m)} w-full justify-center`}>
                          {m}
                        </button>
                      </li>
                    ))}
                  </ul>
                  <label className="mt-4 w-full">
                    <span className="sr-only">한 줄 소감 (선택)</span>
                    <input maxLength={100} placeholder="한 줄 소감 (선택)" className="h-12 w-full rounded-full border border-white/25 bg-surface/80 px-5 text-sm text-ink placeholder:text-ink-muted focus:border-amber/60" />
                  </label>
                  <button
                    type="button"
                    disabled={!afterMood}
                    onClick={() => setReviewDone(true)}
                    className="mt-auto min-h-12 w-full cursor-pointer rounded-full bg-amber text-base font-semibold text-black transition-[background-color,opacity] duration-200 hover:bg-amber-soft disabled:cursor-default disabled:opacity-40"
                  >
                    남기기
                  </button>
                </>
              )}
            </div>
          )}
        </main>

        <Link href="/" className="absolute left-1/2 top-1 z-20 -translate-x-1/2 rounded-full px-2 text-[11px] text-ink-muted/70 underline-offset-2 hover:text-ink hover:underline">
          시안 목록
        </Link>
      </div>
    </div>
  );
}

// 문장에서 읽은 감정 단어에만 밑줄을 긋는다. 문장에 실제로 있는 단어만 받는다.
function Underlined({ text, words }: { text: string; words: string[] }) {
  const hit = words.map((w) => ({ w, at: text.indexOf(w) })).filter((x) => x.at >= 0).sort((a, b) => a.at - b.at)[0];
  if (!hit) return <>{text}</>;
  return (
    <>
      {text.slice(0, hit.at)}
      <span className="text-ink underline decoration-amber decoration-2 underline-offset-4">{text.slice(hit.at, hit.at + hit.w.length)}</span>
      {text.slice(hit.at + hit.w.length)}
    </>
  );
}
