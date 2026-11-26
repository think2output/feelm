"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { copy } from "@/content/copy";
import { OPINION_FORM_URL } from "@/lib/client/links";
import { OPINION_TEXT_MAX, sendOpinion } from "@/lib/client/opinion";

// 만족도 5단계. 왼쪽이 1(아쉬웠어요), 오른쪽이 5(너무 좋았어요). 구글폼의 1~5 배율과 같은 순서다
const FACES = ["😞", "🙁", "😐", "🙂", "😍"];

type Props = { open: boolean; onClose: () => void };

// 서비스 의견 남기기 팝업 (시안 2026-11-26). 만족도 이모지 5단계 + 자유 의견.
// 브라우저의 <dialog>를 써서 Esc로 닫기, 바깥을 가리는 막, 팝업 안에 초점 가두기를 브라우저에 맡긴다.
export default function OpinionDialog({ open, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [score, setScore] = useState<number | null>(null);
  const [text, setText] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "failed">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  // 닫을 때 다음에 열면 처음 상태로 보이게 비운다 (Esc로 닫아도 여기로 온다)
  const closed = () => {
    setScore(null);
    setText("");
    setState("idle");
    onClose();
  };

  const submit = async () => {
    if (score === null || state === "sending") return;
    setState("sending");
    setState((await sendOpinion(score, text)) ? "done" : "failed");
  };

  return (
    <dialog
      ref={ref}
      onClose={closed}
      // 팝업 바깥(어두운 막)을 누르면 닫는다. 막은 dialog 요소 자신이라 target으로 구분한다
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      aria-labelledby="opinion-title"
      className="m-auto w-[min(calc(100vw-32px),480px)] rounded-2xl border border-white/10 bg-surface p-0 text-ink backdrop:bg-black/60"
    >
      <div className="relative flex flex-col p-4 sm:p-5">
        <button type="button" onClick={() => ref.current?.close()} aria-label={copy.opinion.close} className="home-press absolute right-1 top-1 grid size-11 cursor-pointer place-items-center rounded-full text-ink-muted hover:text-ink">
          <X size={18} aria-hidden />
        </button>

        <h2 id="opinion-title" className="pr-10 text-lg font-bold leading-7">
          {copy.opinion.title}
        </h2>

        {state === "done" ? (
          <>
            <p role="status" className="mt-4 whitespace-pre-line text-sm leading-relaxed">
              {copy.opinion.done}
            </p>
            <button type="button" onClick={() => ref.current?.close()} className={`${action} mt-5`}>
              {copy.opinion.close}
            </button>
          </>
        ) : (
          <>
            <p className="mt-2 text-sm leading-relaxed">{copy.opinion.desc}</p>

            <div role="radiogroup" aria-label={copy.opinion.scaleLabel} className="mt-4 grid grid-cols-5 gap-2">
              {FACES.map((face, i) => {
                const on = score === i + 1;
                return (
                  <button
                    key={face}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    aria-label={copy.opinion.scale[i]}
                    onClick={() => setScore(i + 1)}
                    className={`home-press grid min-h-[50px] cursor-pointer place-items-center rounded-xl border text-2xl leading-none ${
                      on ? "border-white/40 bg-bg" : "border-transparent bg-white/[0.07] hover:border-white/20"
                    }`}
                  >
                    <span aria-hidden>{face}</span>
                  </button>
                );
              })}
            </div>
            <div aria-hidden className="mt-2 flex justify-between text-sm">
              <span>{copy.opinion.low}</span>
              <span>{copy.opinion.high}</span>
            </div>

            <label className="mt-4 block">
              <span className="sr-only">{copy.opinion.placeholder}</span>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                maxLength={OPINION_TEXT_MAX}
                rows={3}
                placeholder={copy.opinion.placeholder}
                className="block w-full resize-none rounded-xl border border-white/25 bg-transparent px-3 py-2.5 text-base leading-relaxed text-ink placeholder:text-ink-muted focus:border-amber/60"
              />
            </label>
            {/* 자유 글에 개인정보를 적지 않도록 안내한다 (설계 문서 화면 3 "의견 남기기", 구글폼의 안내와 같은 문구) */}
            <p className="mt-1.5 text-xs text-ink-muted">{copy.opinion.privacy}</p>

            <button type="button" onClick={submit} disabled={score === null || state === "sending"} className={`${action} mt-4`}>
              {state === "sending" ? copy.opinion.sending : copy.opinion.submit}
            </button>

            {state === "failed" && (
              <p role="alert" className="mt-3 text-center text-sm text-ink">
                {copy.opinion.failed}{" "}
                <a href={OPINION_FORM_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-amber-soft">
                  {copy.opinion.openForm}
                </a>
              </p>
            )}

            <p className="mt-4 text-center text-sm text-ink">{copy.opinion.note}</p>
          </>
        )}
      </div>
    </dialog>
  );
}

const action =
  "home-press flex min-h-[50px] w-full cursor-pointer items-center justify-center rounded-xl bg-white/[0.07] text-base font-semibold text-ink hover:bg-white/[0.12] disabled:cursor-default disabled:text-ink-muted disabled:hover:bg-white/[0.07]";
