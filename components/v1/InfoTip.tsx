"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Info } from "lucide-react";

type Props = {
  /** 말풍선에 나오는 설명 */
  text: string;
  /** 아이콘을 화면 읽기 프로그램이 읽는 이름 */
  label: string;
  /** 말풍선이 뜨는 쪽. 화면 아래쪽에 있는 줄은 위로 띄워야 잘리지 않는다 */
  side?: "top" | "bottom";
  /** 말풍선을 아이콘의 어디에 맞출지. 줄 끝에 있는 아이콘은 오른쪽에 맞춰야 화면 밖으로 나가지 않는다 */
  align?: "center" | "end";
};

// 글 옆의 ⓘ 아이콘과 설명 말풍선. 웹에서는 올리거나 탭 키로 가면 뜨고, 폰에서는 눌러서 연다.
// 바깥을 누르거나 Esc를 누르면 닫힌다. 아이콘은 작게 보이지만 누르는 영역은 44px이다.
// (결과 화면 "먼저 본 사람들"의 말풍선과 같은 모양이다)
export default function InfoTip({ text, label, side = "bottom", align = "center" }: Props) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLSpanElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const out = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", out);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", out);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  return (
    <span ref={box} className="group relative inline-flex align-middle">
      <button
        type="button"
        aria-label={label}
        aria-describedby={id}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        onBlur={() => setOpen(false)}
        className="relative flex size-4 cursor-pointer items-center justify-center rounded-full text-ink-muted before:absolute before:-inset-3.5 before:content-[''] hover:text-ink"
      >
        <Info size={14} aria-hidden />
      </button>
      <span
        id={id}
        role="tooltip"
        className={`pointer-events-none absolute z-10 w-max max-w-[240px] rounded-lg border border-line bg-surface-2 px-2.5 py-1.5 text-left text-[11px] font-normal leading-4 text-ink shadow-lg transition-opacity duration-150 motion-reduce:transition-none group-focus-within:opacity-100 [@media(hover:hover)]:group-hover:opacity-100 ${
          side === "top" ? "bottom-full mb-2" : "top-full mt-2"
        } ${align === "end" ? "-right-2" : "left-1/2 -translate-x-1/2"} ${open ? "opacity-100" : "opacity-0"}`}
      >
        {text}
      </span>
    </span>
  );
}
