"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, Phone, RotateCw } from "lucide-react";
import type { OttId, Provider, RecommendSuccessV0 } from "@/types/api";
import { copy } from "@/content/copy";
import { requestRecommend, warm, type ClientError } from "@/lib/client/api";
import { track } from "@/lib/client/analytics";
import { useStored } from "@/lib/client/storage";
import Orb, { type OrbState } from "./Orb";
import OttPicker from "./OttPicker";
import Result, { type Feedback } from "./Result";
import "./home.css";

// input 입력 → reading 읽고 고르는 중 → result 결과(1편) / error 오류
// crisis: 힘든 마음이 느껴지는 글이면 영화보다 상담 안내가 먼저 나온다
type Phase = "input" | "reading" | "crisis" | "error" | "result";
type Sent = { text: string; chipId?: string };
type SendOpts = { skipCrisisCheck?: boolean };

const INPUT_MAX = 300; // 서버도 같은 값으로 거절한다 (invalid_input)
const LEAVE_MS = 150; // 화면이 바뀔 때 나가는 내용이 흐려지는 시간
const MIN_READING_MS = 2500; // 응답이 빨라도 읽는 장면은 이만큼 보여 준다 (바로 나오면 미리 정해 둔 것처럼 보인다)
const SLOW_AFTER_MS = 10_000; // 이만큼 넘게 기다리면 문구를 바꾼다

// 다시 시도해도 소용없는 오류(오늘은 쉬어요, 입력 문제)에는 "다시 시도" 버튼을 보여 주지 않는다
const RETRYABLE: ClientError[] = ["timeout", "ai_invalid", "no_provider", "network"];

const chip = `home-press flex min-h-11 shrink-0 cursor-pointer items-center rounded-full border border-white/15 bg-surface/70 px-3.5 text-sm text-ink hover:border-amber/50 hover:text-amber-soft`;
const delay = (s: number) => ({ "--rise-delay": `${s}s` }) as CSSProperties;

// 첫 화면. 가운데 오브 하나가 계속 이어지고, 그 아래 내용만 단계마다 바뀐다 (v1 시안의 흐름).
export default function HomeShell() {
  const [phase, setPhase] = useState<Phase>("input");
  const [draft, setDraft] = useState("");
  const [said, setSaid] = useState(""); // 방금 보낸 문장 (읽는 중 화면에 다시 보여 준다)
  const [slow, setSlow] = useState(false);
  const [error, setError] = useState<ClientError | null>(null);
  const [result, setResult] = useState<RecommendSuccessV0 | null>(null);
  const [leaving, setLeaving] = useState(false);
  // 내 OTT는 브라우저에 기억한다. null = 아직 고른 적 없음, 빈 배열 = "상관없어요"
  const [myOtt, setMyOtt, ottReady] = useStored<OttId[] | null>("feelm:my_ott", null);

  const seq = useRef(0); // 요청 번호. 오래된 응답이 새 화면을 덮어쓰지 못하게 한다
  const inFlight = useRef(false);
  const lastSent = useRef<Sent | null>(null);
  const lastOpts = useRef<SendOpts | undefined>(undefined); // 다시 보낼 때 같은 조건(위기 확인 건너뛰기)을 그대로 쓴다
  const clicked = useRef(new Set<string>()); // 보러 가기를 이미 누른 추천 ID. 추천 1건당 첫 클릭만 결정으로 센다 (GA is_first_click)
  const scroller = useRef<HTMLElement>(null);
  const leaveTimer = useRef<number | undefined>(undefined);
  const typed = useRef(false); // input_start는 처음 타이핑할 때 한 번만 보낸다
  const recIndex = useRef(0); // 이번 방문에서 몇 번째로 받은 추천인지 (GA rec_index). 첫 추천이 1

  // 서버 미리 깨우기: 사용자가 입력하는 동안 서버가 준비되게 한다
  useEffect(() => {
    warm();
    return () => window.clearTimeout(leaveTimer.current);
  }, []);

  // 화면을 바꿀 때: 지금 내용이 먼저 흐려지고(LEAVE_MS), 그다음 새 내용이 나타난다. 오브는 이 바깥에 있어서 끊기지 않고 이어진다
  const swap = useCallback((next: () => void) => {
    setLeaving(true);
    window.clearTimeout(leaveTimer.current);
    leaveTimer.current = window.setTimeout(() => {
      next();
      scroller.current?.scrollTo(0, 0); // 긴 결과 화면을 내려 본 뒤에도 새 내용은 맨 위부터 보이게
      setLeaving(false);
    }, LEAVE_MS);
  }, []);

  const request = useCallback(
    async (sent: Sent, opts?: SendOpts) => {
      if (inFlight.current) return; // 응답을 기다리는 중의 중복 요청(연타, Enter 두 번)은 무시
      inFlight.current = true;
      const id = ++seq.current;
      lastSent.current = sent;
      lastOpts.current = opts;
      // 사용자가 쓴 문장은 GA로 보내지 않는다. 입력 방식만 보낸다
      track("recommend_request", { input_type: sent.chipId ? "chip" : "text" });
      swap(() => {
        setSaid(sent.text);
        setDraft("");
        setSlow(false);
        setError(null);
        setPhase("reading");
      });

      const startedAt = performance.now();
      const slowTimer = window.setTimeout(() => {
        if (id === seq.current) setSlow(true);
      }, SLOW_AFTER_MS);

      try {
        const res = await requestRecommend({
          text: sent.text,
          chip_id: sent.chipId,
          my_ott: myOtt ?? [], // 고르지 않고 넘어가면 "상관없어요"로 처리
          skip_crisis_check: opts?.skipCrisisCheck,
        });
        const clientWaitMs = Math.round(performance.now() - startedAt);
        if (id !== seq.current) return; // 그사이 처음으로 돌아갔거나 다른 요청으로 넘어갔다

        if (!res.ok) {
          track("recommend_error", { error_type: res.error });
          swap(() => {
            setError(res.error);
            setPhase("error");
          });
          return;
        }
        if (res.crisis) {
          // 위기 안내가 떴다는 사실은 GA로 보내지 않는다. 서버가 하루 합계로만 센다 (측정 계획서 4-4)
          swap(() => setPhase("crisis"));
          return;
        }

        // 너무 빨리 돌아온 결과는 최소 시간만큼 읽는 장면을 더 보여 준다 (오류·상담 안내는 기다리게 하지 않는다)
        const remain = MIN_READING_MS - clientWaitMs;
        if (remain > 0) {
          await new Promise((r) => setTimeout(r, remain));
          if (id !== seq.current) return;
        }
        track("recommend_success", {
          recommendation_id: res.recommendation_id,
          emotion: res.emotion,
          movie_id: res.movie.id,
          latency_ms: res.meta.latency_ms,
          client_wait_ms: clientWaitMs,
          cold_start: res.meta.cold_start,
          on_my_ott: res.meta.on_my_ott,
        });
        // 새 추천이 화면에 뜰 때만 회차를 올린다. 실패하면 여기까지 오지 않으므로 값이 그대로 남는다 (측정 계획서 4-1)
        recIndex.current += 1;
        track("result_view", {
          recommendation_id: res.recommendation_id,
          emotion: res.emotion,
          movie_id: res.movie.id,
          rec_index: recIndex.current,
          on_my_ott: res.meta.on_my_ott,
        });
        swap(() => {
          setResult(res);
          setPhase("result");
        });
      } finally {
        window.clearTimeout(slowTimer);
        inFlight.current = false;
      }
    },
    [myOtt, swap],
  );

  const send = (text: string, chipId?: string) => {
    const value = text.trim().slice(0, INPUT_MAX);
    if (value) void request({ text: value, chipId });
  };

  // 처음 화면으로. 진행 중인 응답이 있더라도 더는 화면을 바꾸지 못하게 한다
  const reset = () => {
    seq.current++;
    swap(() => {
      setPhase("input");
      setSaid("");
      setError(null);
      setResult(null);
    });
  };

  // 같은 문장으로 한 번 더 요청한다 (오류 화면의 다시 시도, 결과 화면의 다시 추천받기)
  const resend = () => {
    if (lastSent.current) void request(lastSent.current, lastOpts.current);
  };

  const retry = () => {
    // 버튼을 누른 화면의 회차를 보낸다. 첫 추천 화면에서 누르면 1 (측정 계획서 4-1)
    if (result) track("retry_click", { rec_index: recIndex.current, emotion: result.emotion });
    resend();
  };

  // 보러 가기 = 이 영화를 보기로 결정했다는 신호 (핵심 지표). 이동은 링크가 새 창으로 바로 하고, 여기서는 기록만 한다
  const goWatch = (provider: Provider) => {
    if (!result) return;
    const id = result.recommendation_id;
    track("ott_click", {
      recommendation_id: id,
      movie_id: result.movie.id,
      is_first_click: !clicked.current.has(id),
      provider: provider.id,
      is_my_ott: provider.is_my_ott,
      seconds_since_landing: Math.round(performance.now() / 1000), // 첫 화면이 열린 뒤 지난 시간
      link_type: provider.link_type,
      rec_index: recIndex.current,
    });
    clicked.current.add(id);
  };

  // 좋아요·싫어요. 지금은 GA로만 보낸다. 서버 저장(/api/feedback)과 "싫어요한 영화 다시 안 뜨게 하기"는 서버 약속이 생기면 붙인다
  const giveFeedback = (kind: Feedback) => {
    if (!result) return;
    track(kind === "like" ? "feedback_like" : "feedback_dislike", { emotion: result.emotion, movie_id: result.movie.id });
  };

  // "다른 후보도 고민했어요"를 펼쳤을 때. 칸은 서버가 후보를 보내 줄 때만 나온다
  const expandCandidates = () => {
    if (result) track("candidates_expand", { rec_index: recIndex.current, emotion: result.emotion });
  };

  const changeOtt = (next: OttId[]) => {
    track("ott_select", { providers: next.join(",") || "any", is_first: myOtt === null });
    setMyOtt(next);
  };

  const orbState: OrbState = phase === "reading" ? "thinking" : "idle";
  const orbTop = phase === "input" ? 36 : 12;

  return (
    <div className="relative flex h-dvh w-full flex-col overflow-clip bg-bg">
      {/* 오브 뒤의 빛 번짐. 스크롤 영역(main) 안에 두면 헤더 경계에서 잘리므로 바깥에 두고, 오브 중심을 따라 같은 시간·곡선으로 움직인다 */}
      {phase !== "result" && (
      <span
        aria-hidden
        className={`home-glow pointer-events-none absolute left-1/2 size-[440px] rounded-full transition-[top,transform] duration-700 ease-out-expo motion-reduce:transition-none`}
        style={{ top: 68 + orbTop + 66, transform: "translate(-50%, -50%)" }}
      />
      )}

      {/* 헤더는 바탕 없이 화면 위에 떠 있다. 자리를 따로 차지하지 않아서 내용이 헤더 경계에서 끊겨 보이지 않는다 */}
      <header className="pointer-events-none absolute inset-x-0 top-0 z-20 flex h-[68px] items-center px-4 lg:px-6">
        {/* 로고는 심벌만 쓴다. 누르면 처음 화면으로 돌아간다 */}
        <button type="button" onClick={reset} aria-label={copy.logoLabel} className={`home-press pointer-events-auto grid size-11 cursor-pointer place-items-center rounded-xl`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo/feelm-symbol.svg" width={180} height={230} alt="" draggable={false} className="h-8 w-auto" />
        </button>
      </header>

      {/* 헤더 높이만큼 위 여백을 두고 화면 맨 위부터 차지한다. 스크롤해 올라간 내용은 로고 아래에서 선으로 잘리지 않고 서서히 사라진다 */}
      <main ref={scroller} className="no-scrollbar relative flex min-h-0 flex-1 flex-col overflow-y-auto overflow-x-clip pt-[68px] [mask-image:linear-gradient(to_bottom,transparent_0,transparent_16px,black_68px)]">
        {/* 오브: 한 개를 계속 써서, 화면이 바뀌어도 끊기지 않고 이어진다. 결과에서는 말 걸기 옆의 작은 오브가 대신한다 (v1 시안) */}
        {phase !== "result" && (
        <div
          className="relative mx-auto w-40 shrink-0 transition-[height,margin] duration-700 ease-out-expo motion-reduce:transition-none"
          style={{ height: 132, marginTop: orbTop }}
        >
          <div
            className="absolute left-1/2 top-1/2 transition-transform duration-700 ease-out-expo motion-reduce:transition-none"
            style={{ transform: "translate(-50%, -50%)" }}
          >
            <Orb size={112} state={orbState} />
          </div>
        </div>
        )}

        {/* 단계마다 바뀌는 내용. 화면이 바뀔 때 먼저 흐려졌다가 새 내용으로 돌아온다 */}
        <div
          className={`mx-auto flex w-full max-w-[560px] shrink-0 grow flex-col transition-opacity ease-out motion-reduce:transition-none ${phase === "result" ? "lg:max-w-[880px]" : ""}`}
          style={{ opacity: leaving ? 0 : 1, transitionDuration: `${LEAVE_MS}ms` }}
        >
          {phase === "input" && (
            <>
              <h1 className={`home-rise mt-4 whitespace-pre-line px-8 text-center font-serif text-xl leading-7`}>{copy.input.title}</h1>
              <p className={`home-rise mx-auto mt-3 max-w-[300px] px-2 text-center text-sm leading-5 text-ink-muted`} style={delay(0.06)}>
                {copy.input.guide}
              </p>

              {/* 글을 쓰지 않아도 되는 가장 쉬운 길. 누르면 그 문장이 바로 보내진다 */}
              <ul aria-label={copy.input.chipsLabel} className="mt-6 flex flex-wrap justify-center gap-2 px-4">
                {copy.chips.map((c, i) => (
                  <li key={c.id} className="home-rise" style={delay(0.12 + i * 0.04)}>
                    <button
                      type="button"
                      onClick={() => {
                        track("chip_click", { chip_id: c.id });
                        send(c.label, c.id);
                      }}
                      className={chip}
                    >
                      {c.label}
                    </button>
                  </li>
                ))}
              </ul>

              {/* 폰에서는 입력창이 화면 아래에 붙고, 넓은 화면에서는 칩 바로 아래에 온다 */}
              <div className="mt-auto flex flex-col gap-2 px-4 pb-5 pt-6 lg:mt-4">
                <OttPicker value={myOtt} ready={ottReady} onChange={changeOtt} />
                <form
                  className="relative"
                  onSubmit={(e) => {
                    e.preventDefault();
                    send(draft);
                  }}
                >
                  <label>
                    <span className="sr-only">{copy.input.label}</span>
                    <input
                      value={draft}
                      onChange={(e) => {
                        if (!typed.current) {
                          typed.current = true;
                          track("input_start");
                        }
                        setDraft(e.target.value);
                      }}
                      maxLength={INPUT_MAX}
                      placeholder={copy.input.placeholder}
                      enterKeyHint="send"
                      autoComplete="off"
                      className="h-14 w-full rounded-full border border-white/25 bg-surface/80 pl-6 pr-14 text-base text-ink backdrop-blur-md transition-colors duration-300 placeholder:text-ink-muted focus:border-amber/60"
                    />
                  </label>
                  <button
                    type="submit"
                    aria-label={copy.input.submit}
                    disabled={!draft.trim()}
                    className={`home-press absolute right-1.5 top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-amber text-black hover:bg-amber-soft disabled:cursor-default disabled:bg-transparent disabled:text-ink-muted`}
                  >
                    <ArrowRight size={18} aria-hidden />
                  </button>
                </form>
                <p className="mt-1 text-center text-[11px] leading-relaxed text-ink-muted">{copy.input.privacy}</p>
              </div>
            </>
          )}

          {phase === "reading" && (
            <div className="flex flex-1 flex-col px-4 pb-6">
              {/* 사용자가 한 말을 다시 보여 준다 */}
              <p className="mx-auto mt-4 max-w-[320px] text-center text-base leading-relaxed text-ink-muted">“{said}”</p>
              <p role="status" className="mt-5 text-center font-serif text-lg leading-7">
                {slow ? copy.reading.slow : copy.reading.status}
              </p>
            </div>
          )}

          {phase === "crisis" && (
            <div className="flex flex-1 flex-col items-center px-6 pb-6 text-center">
              <h1 className={`home-rise mt-6 font-serif text-xl leading-8`}>{copy.crisis.title}</h1>
              <p className={`home-rise mx-auto mt-3 max-w-[300px] text-sm leading-relaxed text-ink-muted`} style={delay(0.08)}>
                {copy.crisis.body}
              </p>

              <div className={`home-rise mt-8 flex w-full flex-col items-center gap-3`} style={delay(0.16)}>
                {/* 손가락으로 누르는 기기(전화를 걸 수 있는 폰): 누르면 바로 전화로 이어지는 버튼 */}
                <a
                  href="tel:109"
                  className={`home-press hidden min-h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-amber text-base font-semibold text-black hover:bg-amber-soft [@media(pointer:coarse)]:flex`}
                >
                  <Phone size={18} aria-hidden />
                  {copy.crisis.call}
                </a>
                {/* 마우스로 쓰는 기기(PC): 전화 버튼이 동작하지 않으니 번호를 크게 보여 준다 */}
                <div className="flex flex-col items-center gap-1 [@media(pointer:coarse)]:hidden">
                  <p className="font-serif text-5xl font-semibold leading-none text-amber-soft">109</p>
                  <p className="mt-2 text-sm text-ink-muted">{copy.crisis.pcHint}</p>
                </div>
              </div>

              {/* 같은 입력으로 위기 확인만 건너뛰고 다시 보낸다 */}
              <button
                type="button"
                onClick={() => lastSent.current && void request(lastSent.current, { skipCrisisCheck: true })}
                className={`${chip} mt-auto w-full justify-center lg:mt-10`}
              >
                {copy.crisis.next}
              </button>
            </div>
          )}

          {phase === "error" && error && (
            <div role="alert" className="flex flex-1 flex-col items-center px-6 pb-6 text-center">
              <h1 className={`home-rise mt-6 whitespace-pre-line font-serif text-xl leading-8`}>{copy.error.messages[error]}</h1>
              <div className={`home-rise mt-auto flex w-full flex-col gap-2 lg:mt-10`} style={delay(0.08)}>
                {RETRYABLE.includes(error) && (
                  <button
                    type="button"
                    onClick={resend}
                    className={`home-press flex min-h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-amber text-base font-semibold text-black hover:bg-amber-soft`}
                  >
                    <RotateCw size={18} aria-hidden />
                    {copy.error.retry}
                  </button>
                )}
                <button type="button" onClick={reset} className={`${chip} w-full justify-center`}>
                  {copy.error.back}
                </button>
              </div>
            </div>
          )}

          {phase === "result" && result && <Result key={result.recommendation_id} result={result} onGo={goWatch} onRetry={retry} onFeedback={giveFeedback} onExpand={expandCandidates} />}
        </div>
      </main>
    </div>
  );
}
