"use client";

import { useState } from "react";
import { Check, Pencil } from "lucide-react";
import type { OttId } from "@/types/api";
import { copy } from "@/content/copy";
import "./home.css";

const OTT_IDS: OttId[] = ["netflix", "tving", "coupang", "disney", "wavve", "watcha"];

type Props = {
  /** 저장된 내 OTT. null = 아직 고른 적 없음(첫 방문), 빈 배열 = "상관없어요" */
  value: OttId[] | null;
  /** 브라우저에 저장된 값을 읽었는지. 읽기 전에는 자리만 잡아 둔다 */
  ready: boolean;
  onChange: (next: OttId[]) => void;
};

const chip = `home-press inline-flex min-h-11 cursor-pointer items-center gap-1 rounded-full border px-3 text-xs`;

// 내 OTT 고르기 (PRD 화면 0). 별도 화면이 아니라 입력창 위의 한 줄이다.
//   첫 방문: "어디서 보세요?" + OTT 칩(여러 개 선택) + "상관없어요"
//   그 뒤:   작은 "내 OTT: 넷플릭스 ✎" 한 줄. 누르면 다시 펼쳐서 바꿀 수 있다
export default function OttPicker({ value, ready, onChange }: Props) {
  // 사용자가 직접 펼치거나 접은 상태. 건드리기 전(null)에는 "고른 적 없으면 펼침"을 따른다
  const [openByUser, setOpenByUser] = useState<boolean | null>(null);
  const open = openByUser ?? value === null;
  const picked = value ?? [];

  const toggle = (id: OttId) => {
    setOpenByUser(true); // 여러 개를 고르는 동안 접히지 않게 한다
    onChange(picked.includes(id) ? picked.filter((x) => x !== id) : [...picked, id]);
  };

  const summary = picked.length ? picked.map((id) => copy.ott.names[id]).join(" · ") : copy.ott.any;

  return (
    // 저장된 값을 읽기 전에는 보이지 않게만 하고 자리는 남겨, 읽은 뒤에 화면이 밀리지 않게 한다
    <div className={`flex min-h-11 items-center justify-center transition-opacity duration-300 ${ready ? "" : "invisible opacity-0"}`}>
      {open ? (
        <div key="open" role="group" aria-label={copy.ott.question} className={`home-rise flex flex-wrap items-center justify-center gap-1.5`}>
          <span className="mr-1 text-sm text-ink">{copy.ott.question}</span>
          {OTT_IDS.map((id) => {
            const on = picked.includes(id);
            return (
              <button
                key={id}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(id)}
                // 선택 상태는 색만으로 구분하지 않고 체크 표시를 함께 보여 준다
                className={`${chip} ${on ? "border-amber bg-amber/10 text-amber-soft" : "border-white/15 bg-surface/70 text-ink hover:border-amber/50 hover:text-amber-soft"}`}
              >
                {on && <Check size={14} aria-hidden />}
                {copy.ott.names[id]}
              </button>
            );
          })}
          {/* 고른 게 없으면 "상관없어요", 하나라도 골랐으면 "다 골랐어요"로 닫는다 */}
          <button
            type="button"
            onClick={() => {
              if (!picked.length) onChange([]);
              setOpenByUser(false);
            }}
            className={`${chip} border-transparent text-ink-muted underline underline-offset-4 hover:text-ink`}
          >
            {picked.length ? copy.ott.done : copy.ott.any}
          </button>
        </div>
      ) : (
        <button
          key="closed"
          type="button"
          aria-label={`${copy.ott.edit} (${summary})`}
          onClick={() => setOpenByUser(true)}
          className={`home-press inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full px-3 text-xs text-ink-muted hover:text-ink`}
        >
          {copy.ott.mine}: <span className="text-ink">{summary}</span>
          <Pencil size={12} aria-hidden />
        </button>
      )}
    </div>
  );
}
