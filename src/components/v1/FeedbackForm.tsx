"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ImagePlus, X } from "lucide-react";

const KINDS = ["추천이 마음에 들었어요", "추천이 아쉬웠어요", "화면이 불편했어요", "이런 게 있으면 좋겠어요"];
const TEXT_MAX = 500;
const CLOSE_MS = 350; // 나가는 움직임 길이. globals.css의 .fb-sheet 닫힘 시간과 같아야 한다
const DISMISS_PX = 120; // 이만큼 끌어내리면 닫는다
const FLICK = 0.11; // 이보다 빠르게(px/ms) 아래로 튕기면 거리가 짧아도 닫는다

type FieldsProps = {
  onClose: () => void;
  /** 어떤 추천을 보고 연 것인지. 있으면 제목 아래에 영화 이름을 보여 준다 */
  movieTitle?: string;
  titleId?: string;
  /** 제목 줄 위에 얹는 것(시트의 손잡이)과, 제목 줄을 잡고 끌 때 쓰는 핸들러(시트만) */
  handle?: React.ReactNode;
  grab?: React.HTMLAttributes<HTMLDivElement>;
  className?: string;
};

// 의견 폼의 내용. 시트(모바일)와 제자리 펼침(웹)이 같이 쓴다.
// 무엇에 대한 이야기인지 고르고(하나), 글을 적고, 원하면 화면 캡처를 한 장 붙인다. 셋 중 하나만 있어도 보낼 수 있다.
// 시안이라 실제로 보내지 않는다. 캡처도 이 브라우저 안에서 미리보기만 한다.
export function FeedbackFields({ onClose, movieTitle, titleId, handle, grab, className = "" }: FieldsProps) {
  const [kind, setKind] = useState<string | null>(null);
  const [text, setText] = useState("");
  const [shot, setShot] = useState<{ url: string; name: string } | null>(null);
  const [sent, setSent] = useState(false);
  const file = useRef<HTMLInputElement>(null);
  const shotUrl = useRef<string | null>(null);

  // 닫혀서 사라질 때 미리보기 주소를 정리한다
  useEffect(
    () => () => {
      if (shotUrl.current) URL.revokeObjectURL(shotUrl.current);
    },
    [],
  );

  const setCapture = (next: { url: string; name: string } | null) => {
    if (shotUrl.current) URL.revokeObjectURL(shotUrl.current);
    shotUrl.current = next?.url ?? null;
    setShot(next);
  };

  const canSend = Boolean(kind || text.trim() || shot);

  return (
    <div className={`flex min-h-0 flex-col ${className}`}>
      <div {...grab} className={`shrink-0 ${grab ? "touch-none" : ""}`}>
        {handle}
        <div className="flex items-start gap-3 px-5 pt-4">
          <div className="min-w-0 flex-1">
            <h2 id={titleId} className="font-serif text-xl font-semibold leading-7">
              {sent ? "고마워요. 잘 읽어 볼게요." : "의견을 들려주세요"}
            </h2>
            {!sent && <p className="mt-1 text-sm leading-5 text-ink-muted">{movieTitle ? `〈${movieTitle}〉 추천을 보고 든 생각을 편하게 적어 주세요.` : "쓰면서 든 생각을 편하게 적어 주세요."}</p>}
          </div>
          <button type="button" onClick={onClose} aria-label="닫기" className="press -mr-2 -mt-1 grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-ink-muted hover:text-ink">
            <X size={20} aria-hidden />
          </button>
        </div>
      </div>

      {sent ? (
        <div className="fb-in flex flex-col items-center px-5 pb-6 pt-6 text-center">
          {/* 보냈다는 확인. 드물게 보는 순간이라 여기에만 작은 등장 움직임을 준다 */}
          <span className="fb-pop grid size-14 place-items-center rounded-full bg-amber/10 text-amber">
            <Check size={24} aria-hidden />
          </span>
          <p role="status" className="mt-4 text-sm leading-relaxed text-ink-muted">
            보내 주신 이야기는 FEELM을 다듬는 데 쓸게요.
            <br />
            (시안에서는 실제로 보내지지 않아요.)
          </p>
          <button type="button" onClick={onClose} className="press mt-6 min-h-12 w-full cursor-pointer rounded-full border border-line text-base text-ink hover:border-amber/50 hover:text-amber-soft">
            닫기
          </button>
        </div>
      ) : (
        <form
          className="no-scrollbar flex min-h-0 flex-col gap-5 overflow-y-auto px-5 pb-5 pt-5"
          onSubmit={(e) => {
            e.preventDefault();
            if (canSend) setSent(true);
          }}
        >
          <fieldset>
            <legend className="text-xs font-medium text-amber-soft">어떤 이야기인가요?</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {KINDS.map((k) => {
                const on = kind === k;
                return (
                  <button
                    key={k}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setKind(on ? null : k)}
                    className={`press flex min-h-11 cursor-pointer items-center rounded-full border px-3.5 text-sm ${
                      on ? "border-amber bg-amber/10 text-amber-soft" : "border-white/15 bg-bg/60 text-ink hover:border-amber/50 hover:text-amber-soft"
                    }`}
                  >
                    {k}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <label className="block">
            <span className="text-xs font-medium text-amber-soft">자세히 알려 주세요 (선택)</span>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={TEXT_MAX}
              rows={4}
              placeholder="예) 추천 이유가 조금 더 길었으면 좋겠어요"
              className="mt-2 block w-full resize-none rounded-2xl border border-white/25 bg-bg/60 px-4 py-3 text-base leading-relaxed text-ink transition-colors duration-300 placeholder:text-ink-muted focus:border-amber/60"
            />
            <span className={`mt-1 block text-right text-xs tabular-nums ${text.length >= TEXT_MAX ? "text-danger" : "text-ink-muted"}`}>
              {text.length} / {TEXT_MAX}
            </span>
          </label>

          <div>
            <p className="text-xs font-medium text-amber-soft">화면 캡처 (선택)</p>
            <input
              ref={file}
              type="file"
              accept="image/*"
              onChange={(e) => {
                const f = e.target.files?.[0];
                e.target.value = "";
                if (f) setCapture({ url: URL.createObjectURL(f), name: f.name });
              }}
              className="hidden"
              tabIndex={-1}
              aria-hidden
            />
            {shot ? (
              <div className="mt-2 flex items-center gap-3 rounded-2xl border border-line bg-bg/60 p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={shot.url} alt="첨부한 화면 캡처 미리보기" className="size-14 shrink-0 rounded-xl object-cover" />
                <p className="min-w-0 flex-1 truncate text-sm text-ink">{shot.name}</p>
                <button type="button" aria-label="첨부한 화면 캡처 빼기" onClick={() => setCapture(null)} className="press grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-ink-muted hover:text-ink">
                  <X size={18} aria-hidden />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => file.current?.click()}
                className="press mt-2 flex min-h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-white/25 text-sm text-ink-muted hover:border-amber/50 hover:text-amber-soft"
              >
                <ImagePlus size={18} aria-hidden />
                화면 캡처 한 장 붙이기
              </button>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <button
              type="submit"
              aria-disabled={!canSend}
              className={`press min-h-12 w-full cursor-pointer rounded-full bg-amber text-base font-semibold text-black hover:bg-amber-soft ${canSend ? "" : "cursor-default opacity-40 hover:bg-amber"}`}
            >
              보내기
            </button>
            <p className="text-center text-[11px] leading-relaxed text-ink-muted">이름이나 연락처는 받지 않아요.</p>
          </div>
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
