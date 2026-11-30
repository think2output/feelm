"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Info } from "lucide-react";

// 어떻게 열었는지에 따라 나타나는 방식이 다르다 (home.css의 .home-tip)
//   hover: 마우스를 올림 → 잠깐 기다렸다가 나타난다(지나가다 스친 것은 띄우지 않는다)
//   key:   키보드로 옴 → 움직임 없이 바로 나타나고 바로 사라진다
//   tap:   누름 → 기다리지 않고 나타난다
type How = "hover" | "key" | "tap";

type Props = {
  /** 말풍선에 나오는 설명 */
  text: string;
  /**
   * 아이콘을 화면 읽기 프로그램이 읽는 이름. 설명이 길 때 따로 준다(예: "문장이 어떻게 쓰이는지").
   * 없으면 설명 한 줄이 그대로 아이콘의 이름이 된다
   */
  label?: string;
  /** 말풍선이 뜨는 쪽. 화면 아래쪽에 있는 줄은 위로 띄워야 잘리지 않는다 */
  side?: "top" | "bottom";
  /** 말풍선을 아이콘의 어디에 맞출지. 줄 끝에 있는 아이콘은 오른쪽에 맞춰야 화면 밖으로 나가지 않는다 */
  align?: "center" | "end";
};

// 글 옆의 ⓘ 아이콘과 말풍선 (v1 시안. 결과 화면 "먼저 본 사람들"과 첫 화면 개인정보 안내가 같은 모양으로 쓴다).
// 마우스를 올리거나, 누르거나, 키보드로 가면 뜬다. Esc · 바깥 누르기 · 초점이 떠나면 닫힌다.
// 시안은 "올림·초점"을 CSS(:hover, :focus-within)로 처리해서 Esc를 눌러도 닫히지 않았다. 여기서는 열림을 한 곳(open)에서만 정한다.
export default function InfoTip({ text, label, side = "bottom", align = "center" }: Props) {
  const [open, setOpen] = useState(false);
  const [how, setHow] = useState<How>("tap");
  const box = useRef<HTMLSpanElement>(null);
  const hovering = useRef(false); // 마우스가 아이콘이나 말풍선 위에 있는지
  const id = useId();

  const show = (by: How) => {
    setHow(by);
    setOpen(true);
  };

  // 열려 있는 동안에만: 바깥을 누르거나 Esc를 누르면 닫는다
  useEffect(() => {
    if (!open) return;
    const out = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setHow("key"); // 키보드로 닫을 때는 움직임 없이 바로 닫는다
      setOpen(false);
    };
    document.addEventListener("pointerdown", out);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", out);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  return (
    // 올림은 아이콘과 말풍선을 함께 감싼 이 칸에서 본다. 마우스를 말풍선 위로 옮겨도 닫히지 않는다
    <span
      ref={box}
      className="relative inline-flex"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return; // 손가락은 "올림"이 없다. 누르기(onClick)로만 연다
        hovering.current = true;
        if (!open) show("hover");
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        hovering.current = false;
        setOpen(false);
      }}
    >
      <button
        type="button"
        // 이름을 따로 주면 설명은 "덧붙는 설명"으로 읽히게 잇는다. 이름이 없으면 설명이 곧 이름이다
        aria-label={label ?? text}
        aria-describedby={label ? id : undefined}
        onClick={(e) => {
          // 마우스를 올려 이미 열린(열리는 중인) 상태에서 누르면 닫지 않고 바로 보여 준다. 그 밖에는 누를 때마다 열고 닫는다
          if (hovering.current) show("tap");
          else if (open) setOpen(false);
          else show(e.detail === 0 ? "key" : "tap"); // detail 0 = 키보드(Enter·Space)로 누름
        }}
        // 키보드로 왔을 때만 연다. 마우스·손가락으로 눌러 생긴 초점은 onClick이 맡는다
        onFocus={(e) => e.currentTarget.matches(":focus-visible") && show("key")}
        onBlur={() => setOpen(false)}
        // 아이콘은 작게 보이지만 누르는 영역은 44px이다 (before로 사방 14px씩 넓힘)
        className={`home-press relative flex size-4 cursor-pointer items-center justify-center rounded-full before:absolute before:-inset-3.5 before:content-[''] hover:text-ink ${open ? "text-ink" : "text-ink-muted"}`}
      >
        <Info size={14} aria-hidden />
      </button>
      {/* 말풍선: 기본은 아이콘 바로 아래 가운데. side·align으로 위쪽·오른쪽 맞춤으로 바꾼다.
          설명이 버튼 이름으로 이미 읽힐 때는 화면 읽기 프로그램에 한 번 더 읽히지 않게 숨긴다. 이름을 따로 줬을 때는 숨기지 않는다(버튼의 설명으로 읽힌다).
          아이콘 쪽 여백(pt-2 · pb-2)은 아이콘과 말풍선 사이의 틈이다. 틈까지 이 칸에 넣어 둬야 마우스가 건너가는 동안 닫히지 않는다 */}
      <span
        id={label ? id : undefined}
        role={label ? "tooltip" : undefined}
        aria-hidden={label ? undefined : true}
        data-open={open}
        data-how={how}
        data-side={side}
        data-align={align}
        className={`home-tip absolute z-10 w-max max-w-[240px] ${side === "top" ? "bottom-full pb-2" : "top-full pt-2"} ${align === "end" ? "-right-2" : "left-1/2 -translate-x-1/2"}`}
      >
        <span className="block rounded-lg border border-line bg-surface-2 px-2.5 py-1.5 text-left text-[11px] font-normal leading-4 text-ink shadow-lg">{text}</span>
      </span>
    </span>
  );
}
