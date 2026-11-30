"use client";

import { Check } from "lucide-react";
import { FIRST_ASK, MY_OTT_CHOICES, OTTS, type OttId } from "@/data/v1";

// 느긋하게 떠오르는 박자. 이 화면과, 여기서 넘어간 직후의 홈 화면이 같이 쓴다(V1App)
export const SOFT_RISE = { dur: "1.1s", ease: "cubic-bezier(0.3, 0.7, 0.3, 1)" };

type Props = {
  picked: OttId[];
  onToggle: (id: OttId) => void;
  /** 다 골랐거나 "상관없어요"를 눌렀을 때. 홈(한 줄 적기)으로 넘어간다 */
  onDone: () => void;
};

// 떠오르는 박자(11/30 태오: "너무 빨리 떠오른다, 조금 더 여유 있게"). 한 덩이가 떠오르는 시간은 1.1초(다른 화면은 0.7초)이고,
// 제목 → 안내 → 로고 칩 → 버튼 → 맨 아래 한 줄이 0.17~0.33초씩 간격을 두고 차례로 나온다. 마지막 줄까지 약 2.4초 (처음 값에서 10% 더 느리게, 11/30)
const DUR = SOFT_RISE.dur;
// 다른 화면의 곡선(ease-linger)은 시작하자마자 거의 다 나타나서 빠르게 느껴진다. 여기서는 처음부터 끝까지 고르게 떠오르는 완만한 곡선을 쓴다
const EASE = SOFT_RISE.ease;

// 비교 시안(2026-11-30 태오): 처음 온 사람에게 홈보다 먼저 보여 주는 질문 하나짜리 화면.
// 홈에서는 "어디서 보세요?" 칩 줄을 놓치는 사람이 많고, 펼쳐진 칩 줄이 입력창을 아래로 밀어서 여기로 떼어 냈다.
// 사용법을 설명하지 않는다. 질문 하나만 묻고, "상관없어요"로 바로 넘어갈 수 있다. 홈에는 "내 OTT: ○○ ✎" 한 줄이 남아 나중에 바꿀 수 있다.
// 로고 칩은 결과 화면 "보러 가기"와 같은 크기의 흰 알약(76×40)이다. 홈의 칩은 자리가 좁아 줄여 쓴 것이다
export default function FirstAsk({ picked, onToggle, onDone }: Props) {
  const some = picked.length > 0;
  return (
    <div className="flex flex-1 flex-col items-center px-6 pb-6 text-center">
      <h1 className="rise mt-4 font-serif text-xl leading-7" style={{ "--rise-delay": "0.165s", "--rise-dur": DUR, "--rise-ease": EASE } as React.CSSProperties}>{FIRST_ASK.title}</h1>
      <p className="rise mt-3 whitespace-pre-line text-sm leading-5 text-ink-muted" style={{ "--rise-delay": "0.44s", "--rise-dur": DUR, "--rise-ease": EASE } as React.CSSProperties}>
        {FIRST_ASK.guide}
      </p>

      <div role="group" aria-label={FIRST_ASK.title} className="rise mt-8 grid grid-cols-3 gap-x-3 gap-y-2" style={{ "--rise-delay": "0.77s", "--rise-dur": DUR, "--rise-ease": EASE } as React.CSSProperties}>
        {MY_OTT_CHOICES.map((id) => {
          const on = picked.includes(id);
          const ott = OTTS[id];
          return (
            <button key={id} type="button" aria-pressed={on} aria-label={ott.name} onClick={() => onToggle(id)} className="press relative grid min-h-12 cursor-pointer place-items-center rounded-full px-1">
              <span
                className={`grid h-10 w-[76px] place-items-center rounded-full bg-white px-2.5 transition-[box-shadow,opacity] duration-200 ${
                  on ? "shadow-[0_0_0_2px_var(--color-bg),0_0_0_4px_var(--color-amber)]" : "opacity-80 hover:opacity-100"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={ott.logo} alt="" draggable={false} style={{ width: ott.logoW }} className={`h-auto max-w-none shrink-0 ${id === "disney" ? "-translate-y-[2px]" : ""}`} />
              </span>
              {on && (
                <span aria-hidden className="absolute right-0 top-0 grid size-[18px] place-items-center rounded-full bg-amber text-black">
                  <Check size={12} strokeWidth={3} />
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* 하나라도 고르면 주 버튼("다 골랐어요"), 안 골랐으면 옅은 버튼("상관없어요"). 자리는 같아서 고르는 동안 버튼이 움직이지 않는다 */}
      <button
        type="button"
        onClick={onDone}
        className={`rise press mt-8 inline-flex min-h-12 min-w-[168px] cursor-pointer items-center justify-center rounded-full px-6 text-base font-semibold transition-colors duration-200 ${
          some ? "bg-amber text-black hover:bg-amber-soft" : "border border-white/15 text-ink hover:border-amber/50 hover:text-amber-soft"
        }`}
        style={{ "--rise-delay": "1.1s", "--rise-dur": DUR, "--rise-ease": EASE } as React.CSSProperties}
      >
        {some ? FIRST_ASK.done : FIRST_ASK.skip}
      </button>
      <p className="rise mt-3 text-xs text-ink-muted" style={{ "--rise-delay": "1.265s", "--rise-dur": DUR, "--rise-ease": EASE } as React.CSSProperties}>
        {FIRST_ASK.later}
      </p>
    </div>
  );
}
