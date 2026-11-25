"use client";

import { useState } from "react";
import { Annoyed, ArrowRight, Frown, HeartHandshake, Laugh, Meh, Mic, Square, type LucideIcon } from "lucide-react";
import type { Mood } from "@/data/drafts";
import { EXAMPLE_INPUT } from "@/data/drafts";
import type { Flow } from "@/hooks/useFlow";

// 표정 아이콘은 문구가 말하는 기분과 같은 얼굴이고, "위로가 필요해요"만 맞잡은 손이다
export const MOOD_ICON: Record<string, LucideIcon> = { happy: Laugh, tired: Annoyed, soso: Meh, complex: Frown, comfort: HeartHandshake };

// 감정 칩(모바일 44px). 누르면 바로 추천이 시작되므로 처리 중에는 비활성이 된다.
export function MoodChip({ mood, onPick, disabled, className = "" }: { mood: Mood; onPick: (mood: Mood) => void; disabled?: boolean; className?: string }) {
  const Face = MOOD_ICON[mood.id] ?? Meh;
  return (
    <button
      type="button"
      onClick={() => onPick(mood)}
      disabled={disabled}
      className={`flex min-h-11 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-surface/70 px-3 text-xs text-ink transition-[color,background-color,border-color,transform] duration-300 hover:border-amber/50 hover:bg-amber/10 hover:text-amber-soft active:scale-[0.96] disabled:cursor-wait disabled:opacity-60 ${className}`}
    >
      <Face size={14} aria-hidden className="text-amber" />
      {mood.label}
    </button>
  );
}

// 기분을 글로 적는 입력창(56px). 테두리 색이 상태를 알려 준다: 기본 흰 25% · 입력 중 앰버 60% · 듣는 중 빨강 60% · 찾는 중 앰버 40%.
export function MoodInput({ flow, className = "" }: { flow: Flow; className?: string }) {
  const [text, setText] = useState("");
  const listening = flow.phase === "listening";
  return (
    <form
      className={`relative min-w-0 ${className}`}
      onSubmit={(e) => {
        e.preventDefault();
        flow.ask(text);
        setText("");
      }}
    >
      <label>
        <span className="sr-only">오늘 기분을 적어 주세요. 어울리는 영화를 골라 드려요.</span>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={200}
          readOnly={flow.busy}
          aria-busy={flow.busy}
          placeholder={`예) ${EXAMPLE_INPUT}`}
          className={`h-14 w-full rounded-full border bg-surface/80 pl-6 pr-14 text-base text-ink backdrop-blur-md transition-[border-color,opacity] duration-500 placeholder:text-ink-muted ${
            flow.busy ? "border-amber/40 opacity-60" : listening ? "border-rec/60" : "border-white/25 focus:border-amber/60"
          }`}
        />
      </label>
      <button
        type="submit"
        aria-label="추천받기"
        disabled={flow.busy}
        className="absolute right-1.5 top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-ink-muted transition-colors duration-200 hover:bg-amber/15 hover:text-amber"
      >
        <ArrowRight size={18} aria-hidden />
      </button>
    </form>
  );
}

// 음성 입력 버튼. 앰버 원은 "말할 수 있다", 빨간 고리와 네모는 "듣는 중(누르면 멈춤)"이다.
// size는 바깥 지름(px). 시안 B는 90px로 키워 쓴다.
export function MicButton({ flow, size = 56, rings = false }: { flow: Flow; size?: number; rings?: boolean }) {
  const listening = flow.phase === "listening";
  const iconSize = Math.round(size * 0.39);
  return (
    <span className="relative grid shrink-0 place-items-center" style={{ width: size, height: size }}>
      {(rings || listening) && (
        <>
          <span aria-hidden className={`mic-ring absolute inset-0 rounded-full border ${listening ? "border-rec" : "border-amber"}`} />
          <span aria-hidden data-delay="1" className={`mic-ring absolute inset-0 rounded-full border ${listening ? "border-rec" : "border-amber"}`} />
        </>
      )}
      <button
        type="button"
        onClick={flow.toggleMic}
        disabled={flow.busy}
        aria-pressed={listening}
        aria-label={listening ? "듣는 중이에요. 누르면 멈춰요" : "눌러서 말하기"}
        className={`relative grid size-full cursor-pointer place-items-center rounded-full transition-[background-color,box-shadow,transform] duration-200 active:scale-[0.94] disabled:cursor-wait disabled:opacity-60 ${
          listening ? "bg-surface text-rec ring-2 ring-rec" : "bg-amber text-black hover:bg-amber-soft"
        }`}
      >
        {listening ? <Square size={Math.round(iconSize * 0.82)} fill="currentColor" aria-hidden /> : <Mic size={iconSize} aria-hidden />}
      </button>
    </span>
  );
}

// 화면 아래에 고정하는 입력 줄: 입력창 + 마이크
export function InputDock({ flow }: { flow: Flow }) {
  return (
    <div className="flex items-center gap-3">
      <MoodInput flow={flow} className="flex-1" />
      <MicButton flow={flow} />
    </div>
  );
}

// "이렇게 읽었어요" 감정 태그. 사용자의 말에서 읽은 마음을 2~4개 보여 준다.
export function ReadingTags({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <span className="text-xs text-ink-muted">이렇게 읽었어요</span>
      {tags.map((tag) => (
        <span key={tag} className="rounded-full border border-amber/40 bg-black/30 px-2.5 py-0.5 text-sm text-amber-soft backdrop-blur-md">
          {tag}
        </span>
      ))}
    </div>
  );
}
