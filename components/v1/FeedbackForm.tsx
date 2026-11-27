"use client";

import { useEffect, useId, useRef, useState } from "react";
import { X } from "lucide-react";

// 2026-11-27: 배포 사이트(feelm-movie.vercel.app)의 "서비스 의견 남기기" 창과 같은 내용·문구로 맞췄다.
// 만족도 다섯 단계(표정) + 자유 의견(1000자) → 의견 보내기. 만족도나 글 중 하나만 있어도 보낼 수 있다.
// 담는 그릇은 시안의 것을 그대로 쓴다: 모바일은 아래에서 올라오는 시트, 넓은 웹 화면은 버튼 자리에서 펼침.
const SCALE = [
  { label: "아쉬웠어요", face: "😞" },
  { label: "조금 아쉬웠어요", face: "🙁" },
  { label: "보통이에요", face: "😐" },
  { label: "좋았어요", face: "🙂" },
  { label: "너무 좋았어요", face: "😍" },
];
const TEXT_MAX = 1000;
const CLOSE_MS = 400; // 나가는 움직임 길이. globals.css의 .fb-sheet 닫힘 시간과 같아야 한다
const DISMISS_PX = 120; // 이만큼 끌어내리면 닫는다
const FLICK = 0.11; // 이보다 빠르게(px/ms) 아래로 튕기면 거리가 짧아도 닫는다

type FieldsProps = {
  onClose: () => void;
  /** 어떤 추천을 보고 연 것인지(배포 사이트처럼 화면에는 쓰지 않는다) */
  movieTitle?: string;
  titleId?: string;
  /** 제목 줄 위에 얹는 것(시트의 손잡이)과, 제목 줄을 잡고 끌 때 쓰는 핸들러(시트만) */
  handle?: React.ReactNode;
  grab?: React.HTMLAttributes<HTMLDivElement>;
  className?: string;
};

// 의견 창의 내용. 시트(모바일)와 제자리 펼침(웹)이 같이 쓴다. 시안이라 실제로 보내지 않는다.
export function FeedbackFields({ onClose, titleId, handle, grab, className = "" }: FieldsProps) {
  const [score, setScore] = useState<number | null>(null);
  const [text, setText] = useState("");
  const [sent, setSent] = useState(false);
  const canSend = score !== null || Boolean(text.trim());

  return (
    <div className={`flex min-h-0 flex-col ${className}`}>
      <div {...grab} className={`shrink-0 ${grab ? "touch-none" : ""}`}>
        {handle}
        <div className="flex items-start gap-3 px-5 pt-4">
          <h2 id={titleId} className="min-w-0 flex-1 whitespace-pre-line text-lg font-bold leading-7">
            {sent ? "소중한 의견 감사합니다!\n더 좋은 영화 추천 경험으로 보답할게요." : "FEELM은 어떠셨나요? 🎬"}
          </h2>
          <button type="button" onClick={onClose} aria-label="닫기" className="press -mr-2 -mt-1 grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-ink-muted hover:text-ink">
            <X size={20} aria-hidden />
          </button>
        </div>
      </div>

      {sent ? (
        <div className="fb-in flex flex-col px-5 pb-6 pt-4">
          <p role="status" className="text-sm leading-relaxed text-ink-muted">
            (시안에서는 실제로 보내지지 않아요.)
          </p>
          <button type="button" onClick={onClose} className="press mt-6 flex min-h-[50px] w-full cursor-pointer items-center justify-center rounded-xl bg-white/[0.07] text-base font-semibold text-ink hover:bg-white/[0.12]">
            닫기
          </button>
        </div>
      ) : (
        <form
          className="no-scrollbar flex min-h-0 flex-col overflow-y-auto px-5 pb-5 pt-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (canSend) setSent(true);
          }}
        >
          <p className="text-sm leading-relaxed">더 좋은 영화 추천 경험을 만들 수 있도록 여러분의 솔직한 이야기를 들려주세요.</p>

          <div role="radiogroup" aria-label="FEELM의 영화 추천은 만족스러우셨나요?" className="mt-4 grid grid-cols-5 gap-2">
            {SCALE.map((s, i) => (
              <button
                key={s.label}
                type="button"
                role="radio"
                aria-checked={score === i}
                aria-label={s.label}
                onClick={() => setScore(i)}
                className={`press grid min-h-[50px] cursor-pointer place-items-center rounded-xl border text-2xl leading-none ${
                  score === i ? "border-amber bg-amber/10" : "border-transparent bg-white/[0.07] hover:border-white/20"
                }`}
              >
                <span aria-hidden>{s.face}</span>
              </button>
            ))}
          </div>
          <div aria-hidden className="mt-2 flex justify-between text-sm">
            <span>{SCALE[0].label}</span>
            <span>{SCALE[4].label}</span>
          </div>

          <label className="mt-4 block">
            <span className="sr-only">좋았던 점이나 아쉬웠던 점을 자유롭게 남겨주세요.</span>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={TEXT_MAX}
              rows={3}
              placeholder="좋았던 점이나 아쉬웠던 점을 자유롭게 남겨주세요."
              className="block w-full resize-none rounded-xl border border-white/25 bg-transparent px-3 py-2.5 text-base leading-relaxed text-ink transition-colors duration-300 placeholder:text-ink-muted focus:border-amber/60"
            />
          </label>
          <p className="mt-1.5 text-xs text-ink-muted">이름·연락처 같은 개인정보는 적지 말아 주세요.</p>

          <button
            type="submit"
            disabled={!canSend}
            className="press mt-4 flex min-h-[50px] w-full cursor-pointer items-center justify-center rounded-xl bg-white/[0.07] text-base font-semibold text-ink hover:bg-white/[0.12] disabled:cursor-default disabled:text-ink-muted disabled:hover:bg-white/[0.07]"
          >
            의견 보내기
          </button>
          <p className="mt-4 text-center text-sm text-ink">보내주신 의견은 서비스 개선에 활용되며, 개별 답변은 제공되지 않습니다.</p>
        </form>
      )}
    </div>
  );
}

type SheetProps = {
  open: boolean;
  onClose: () => void;
  movieTitle?: string;
  /** 닫을 때 포커스를 돌려줄 버튼(폼을 연 버튼). 사파리는 눌러도 버튼에 포커스를 주지 않아서 따로 받는다 */
  returnFocus?: React.RefObject<HTMLElement | null>;
};

// 의견 보내기 시트(모바일, 그리고 좁은 화면의 웹). 화면 아래에서 올라오고, 닫을 때는 들어온 길로 나간다.
// 손잡이와 제목 줄을 잡고 끌어내려 닫을 수 있다. 끄는 동안에는 손가락을 그대로 따라오고, 놓으면 제자리로 돌아가거나 닫힌다.
// 넓은 웹 화면에서는 시트를 쓰지 않고, 결과 화면의 "의견 보내기" 자리에서 폼이 그대로 펼쳐진다(Result).
export default function FeedbackForm({ open, onClose, movieTitle, returnFocus }: SheetProps) {
  const [mounted, setMounted] = useState(false);
  const [shown, setShown] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const scrim = useRef<HTMLButtonElement>(null);
  const drag = useRef<{ id: number; startY: number; startT: number; y: number } | null>(null);
  const titleId = useId();

  // 열릴 때: 먼저 그려 놓고 다음 프레임에 들어오는 움직임을 시작한다. 닫힐 때: 나가는 움직임이 끝난 뒤에 지운다
  useEffect(() => {
    if (open) {
      setMounted(true);
      const id = requestAnimationFrame(() => setShown(true));
      return () => cancelAnimationFrame(id);
    }
    setShown(false);
    const t = window.setTimeout(() => {
      setMounted(false);
      returnFocus?.current?.focus(); // 열었던 버튼으로 포커스를 돌려준다
    }, CLOSE_MS);
    return () => window.clearTimeout(t);
  }, [open, returnFocus]);

  // 열리면 창 안으로 포커스를 옮긴다
  useEffect(() => {
    if (shown) panel.current?.focus();
  }, [shown]);

  if (!mounted) return null;

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") return onClose();
    if (e.key !== "Tab") return;
    // 포커스가 창 밖(뒤의 화면)으로 나가지 않게 창 안에서 돈다
    const items = panel.current?.querySelectorAll<HTMLElement>('button:not([disabled]), textarea, input:not([type="file"])');
    if (!items?.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === panel.current)) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const onGrabDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // 이미 끄는 중이면 다른 손가락은 무시한다. 닫기 버튼을 누른 것도 끌기가 아니다
    if (drag.current || (e.target as HTMLElement).closest("button")) return;
    drag.current = { id: e.pointerId, startY: e.clientY, startT: performance.now(), y: 0 };
    e.currentTarget.setPointerCapture(e.pointerId); // 손가락이 손잡이 밖으로 나가도 계속 따라온다
    if (panel.current) panel.current.style.transition = "none";
    if (scrim.current) scrim.current.style.transition = "none";
  };

  const onGrabMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const el = panel.current;
    if (!d || !el || e.pointerId !== d.id) return;
    const dy = e.clientY - d.startY;
    // 아래로는 그대로 따라오고, 위로는 갈수록 덜 움직인다(벽처럼 막지 않고 저항을 준다)
    d.y = dy >= 0 ? dy : -Math.sqrt(-dy) * 2;
    el.style.transform = `translateY(${d.y}px)`;
    if (scrim.current) scrim.current.style.opacity = String(Math.max(0, 1 - Math.max(0, d.y) / el.offsetHeight));
  };

  const onGrabEnd = (e: React.PointerEvent<HTMLDivElement>, cancelled = false) => {
    const d = drag.current;
    if (!d || e.pointerId !== d.id) return;
    drag.current = null;
    const speed = d.y / Math.max(1, performance.now() - d.startT);
    // 직접 준 값을 걷어 내면, 지금 자리에서 전환이 이어받아 제자리로 돌아가거나 아래로 나간다
    if (panel.current) {
      panel.current.style.transition = "";
      panel.current.style.transform = "";
    }
    if (scrim.current) {
      scrim.current.style.transition = "";
      scrim.current.style.opacity = "";
    }
    if (!cancelled && (d.y >= DISMISS_PX || (d.y > 32 && speed > FLICK))) onClose();
  };

  return (
    <div className="absolute inset-0 z-30" onKeyDown={onKeyDown}>
      <button ref={scrim} type="button" aria-label="의견 보내기 닫기" tabIndex={-1} onClick={onClose} data-open={shown} className="fb-scrim absolute inset-0 cursor-default bg-black/60" />

      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        data-open={shown}
        className="fb-sheet absolute inset-x-0 bottom-0 flex max-h-[92%] flex-col rounded-t-3xl border-t border-line bg-surface outline-none"
      >
        <FeedbackFields
          onClose={onClose}
          movieTitle={movieTitle}
          titleId={titleId}
          // 잡는 곳: 손잡이와 제목 줄. 아래의 폼은 스크롤해야 해서 끌기에 쓰지 않는다
          handle={<span aria-hidden className="mx-auto mt-2.5 block h-1 w-9 rounded-full bg-white/20" />}
          grab={{ onPointerDown: onGrabDown, onPointerMove: onGrabMove, onPointerUp: (e) => onGrabEnd(e), onPointerCancel: (e) => onGrabEnd(e, true) }}
        />
      </div>
    </div>
  );
}
