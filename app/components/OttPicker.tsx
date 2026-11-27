"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Check, Pencil } from "lucide-react";
import type { OttId } from "@/types/api";
import { copy } from "@/content/copy";
import { OTT_LOGO } from "./ottLogos";
import "./home.css";

const OTT_IDS: OttId[] = ["netflix", "tving", "coupang", "disney", "wavve", "watcha"];

// 닫힐 때의 박자 (11/27 태오 부탁: "쫀득하게 접히는" 느낌).
// 칩 줄이 가운데로 눌리며 빠지고(FOLD_MS), 그사이 자리가 한 줄 높이로 줄어든다(SHRINK_MS). 접힌 줄은 살짝 넘쳤다가 제자리로 돌아온다(home.css의 home-ott-pop).
// 자주 누르는 곳이 아니라(첫 방문 한 번, 가끔 바꿀 때) 움직임을 넣어도 느려지는 느낌이 없다. 전체 약 0.8초
// (11/27 민주: 처음 값이 너무 얌전해서 눌리는 폭과 튀는 폭을 키웠다)
const FOLD_MS = 200;
const SHRINK_MS = 380;
const CLOSED_H = 44; // 접힌 한 줄의 높이 (min-h-11)
const EASE_OUT = "cubic-bezier(0.23, 1, 0.32, 1)";

type Props = {
  /** 저장된 내 OTT. null = 아직 고른 적 없음(첫 방문), 빈 배열 = "상관없어요" */
  value: OttId[] | null;
  /** 브라우저에 저장된 값을 읽었는지. 읽기 전에는 자리만 잡아 둔다 */
  ready: boolean;
  onChange: (next: OttId[]) => void;
};

// 내 OTT 고르기 (PRD 화면 0). 별도 화면이 아니라 입력창 위의 한 줄이다.
//   첫 방문: "어디서 보세요?" + OTT 로고 칩(여러 개 선택) + "상관없어요"
//   그 뒤:   작은 "내 OTT: 넷플릭스 ✎" 한 줄. 누르면 다시 펼쳐서 바꿀 수 있다
export default function OttPicker({ value, ready, onChange }: Props) {
  // 사용자가 직접 펼치거나 접은 상태. 건드리기 전(null)에는 "고른 적 없으면 펼침"을 따른다
  const [openByUser, setOpenByUser] = useState<boolean | null>(null);
  const open = openByUser ?? value === null;
  const picked = value ?? [];
  // 닫히는 중(칩 줄이 접히는 동안)과, 방금 닫혀서 접힌 줄이 튀어나와야 하는지
  const [folding, setFolding] = useState(false);
  const [popped, setPopped] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const foldTimer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(foldTimer.current), []);

  const toggle = (id: OttId) => {
    setOpenByUser(true); // 여러 개를 고르는 동안 접히지 않게 한다
    onChange(picked.includes(id) ? picked.filter((x) => x !== id) : [...picked, id]);
  };

  // 고른 게 없으면 "상관없어요", 하나라도 골랐으면 "다 골랐어요"로 닫는다
  const close = () => {
    if (folding) return;
    if (!picked.length) onChange([]);
    const box = boxRef.current;
    // 움직임 줄이기 설정이면 접히는 움직임 없이 바로 바꾼다
    if (!box || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOpenByUser(false);
      return;
    }
    // 폰에서는 칩이 두세 줄이라 닫히면 높이가 확 준다. 아래 입력창이 툭 올라오지 않게 자리를 부드럽게 줄인다.
    // 칩 줄은 자리 가운데에 놓여 있어서, 자리가 줄어드는 동안 가운데로 접혀 들어가는 것처럼 보인다
    box.animate([{ height: `${box.offsetHeight}px` }, { height: `${CLOSED_H}px` }], { duration: SHRINK_MS, easing: EASE_OUT });
    setFolding(true);
    foldTimer.current = window.setTimeout(() => {
      setFolding(false);
      setPopped(true);
      setOpenByUser(false);
    }, FOLD_MS);
  };

  const summary = picked.length ? picked.map((id) => copy.ott.names[id]).join(" · ") : copy.ott.any;

  return (
    // 저장된 값을 읽기 전에는 보이지 않게만 하고 자리는 남겨, 읽은 뒤에 화면이 밀리지 않게 한다
    <div ref={boxRef} className={`flex min-h-11 items-center justify-center transition-opacity duration-300 ${ready ? "" : "invisible opacity-0"}`}>
      {open ? (
        <div
          key="open"
          role="group"
          aria-label={copy.ott.question}
          // 닫힐 때: 위아래로 눌리며 흐려진다. 나가는 움직임이라 들어올 때(0.7초)보다 훨씬 짧다
          className={`flex flex-wrap items-center justify-center gap-1.5 ${folding ? "pointer-events-none scale-x-[0.8] scale-y-[0.3] opacity-0 blur-[4px] transition-[scale,opacity,filter]" : "home-rise"}`}
          style={folding ? { transitionDuration: `${FOLD_MS}ms`, transitionTimingFunction: EASE_OUT } : undefined}
        >
          <span className="mr-1 text-sm text-ink">{copy.ott.question}</span>
          {OTT_IDS.map((id) => {
            const on = picked.includes(id);
            const logo = OTT_LOGO[id];
            // 11/27 시안: 글자 대신 OTT 로고. 결과 화면 "보러 가기"와 같은 흰 알약(76×40)을 첫 화면에서는 줄여 쓴다.
            // 웹(1024px~): 61×32, 로고 폭 0.8배 · 폰: 55×29, 로고 폭 0.72배
            // 누르는 칸은 그대로 44px(min-h-11)이라 손가락으로 누르기 쉬운 크기는 유지된다.
            // 화면 읽기 프로그램에는 OTT 이름으로 읽힌다(aria-label)
            return (
              <button key={id} type="button" aria-pressed={on} aria-label={copy.ott.names[id]} onClick={() => toggle(id)} className="home-press relative grid min-h-11 cursor-pointer place-items-center rounded-full">
                {/* 선택 상태는 색만으로 구분하지 않는다: 앰버 테두리 + 오른쪽 위 체크 배지. 안 고른 칩은 살짝 옅게 둔다 */}
                <span
                  className={`grid h-[29px] w-[55px] place-items-center rounded-full bg-white px-1.5 transition-[box-shadow,opacity] duration-200 lg:h-8 lg:w-[61px] lg:px-2 ${
                    on ? "shadow-[0_0_0_2px_var(--color-bg),0_0_0_4px_var(--color-amber)]" : "opacity-80 hover:opacity-100"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={logo.src}
                    alt=""
                    draggable={false}
                    style={{ "--logo-m": `${Math.round(logo.w * 0.72)}px`, "--logo-l": `${Math.round(logo.w * 0.8)}px` } as CSSProperties}
                    // 디즈니+만 위쪽 아치 때문에 가운데에 두면 아래로 처져 보여서 살짝 올린다 (11/27 태오 조정. 크기는 그대로):
                    // 폰 위로 1.5px · 웹 위로 1.7px, 오른쪽 0.5px
                    className={`h-auto w-[var(--logo-m)] max-w-none shrink-0 lg:w-[var(--logo-l)] ${id === "disney" ? "-translate-y-[1.5px] lg:translate-x-[0.5px] lg:-translate-y-[1.7px]" : ""}`}
                  />
                </span>
                {on && (
                  // 체크 배지는 작게 톡 나타난다. 아무것도 없는 데서 생기지 않게 절반 크기에서 시작한다
                  <span
                    aria-hidden
                    className="absolute -right-1 -top-0.5 grid size-4 place-items-center rounded-full bg-amber text-black transition-[scale,opacity] duration-150 ease-out starting:scale-50 starting:opacity-0 motion-reduce:transition-none"
                  >
                    <Check size={11} strokeWidth={3} />
                  </span>
                )}
              </button>
            );
          })}
          <button type="button" onClick={close} className="home-press inline-flex min-h-11 cursor-pointer items-center rounded-full px-3 text-xs text-ink-muted underline underline-offset-4 hover:text-ink">
            {picked.length ? copy.ott.done : copy.ott.any}
          </button>
        </div>
      ) : (
        <button
          key="closed"
          type="button"
          aria-label={`${copy.ott.edit} (${summary})`}
          onClick={() => {
            setPopped(false);
            setOpenByUser(true);
          }}
          // 방금 접혔을 때만 쫀득하게 튀어나온다. 처음부터 접혀 있던 경우(다시 방문)에는 가만히 있는다
          className={`home-press inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full px-3 text-xs text-ink-muted hover:text-ink ${popped ? "home-ott-pop" : ""}`}
        >
          {copy.ott.mine}: <span className="text-ink">{summary}</span>
          <Pencil size={12} aria-hidden />
        </button>
      )}
    </div>
  );
}
