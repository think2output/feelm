"use client";

import { useEffect, useRef, useState } from "react";
import GlassOrb, { type GlassOrbVariant } from "@/components/GlassOrb";
import type { OrbState } from "@/components/Orb";

const STATES: { id: OrbState; label: string }[] = [
  { id: "idle", label: "명령 전 (대기)" },
  { id: "listening", label: "듣는 중" },
  { id: "thinking", label: "찾는 중" },
  { id: "speaking", label: "답하는 중" },
  { id: "still", label: "정지" },
];

const GAINS = [
  { value: 0.7, label: "차분하게" },
  { value: 1, label: "기본" },
  { value: 1.35, label: "조금 더 활발하게" },
];

const VARIANTS: { id: GlassOrbVariant; name: string; note: string; light: boolean }[] = [
  { id: "pearl", name: "유리구 · Figma 그대로", note: "뿌연 유리구 안에 앰버·라벤더·금색이 섞인다. 밝은 바탕용.", light: true },
  { id: "dusk", name: "유리구 · 어두운 화면용", note: "같은 색 구성에서 유리구 속을 맑게 해 FEELM의 어두운 화면에 맞췄다.", light: false },
  { id: "amber", name: "유리구 · 앰버만", note: "라벤더 자리에 옅은 금색을 넣어 브랜드 색으로만 채웠다.", light: false },
];

// 명령 한 번의 흐름: 대기 → 듣는 중 → 찾는 중 → 답하는 중 → 대기
const FLOW: [OrbState, number][] = [
  ["listening", 2600],
  ["thinking", 2800],
  ["speaking", 3200],
  ["idle", 0],
];

// 유리구 오브 시안 세 가지를 같은 상태·같은 세기로 나란히 놓고 비교한다.
export default function GlassOrbLab() {
  const [state, setState] = useState<OrbState>("idle");
  const [gain, setGain] = useState(1);
  const [playing, setPlaying] = useState(false);
  const timers = useRef<number[]>([]);

  const stop = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    setPlaying(false);
  };

  const play = () => {
    stop();
    setPlaying(true);
    let at = 0;
    FLOW.forEach(([next, hold], i) => {
      timers.current.push(
        window.setTimeout(() => {
          setState(next);
          if (i === FLOW.length - 1) setPlaying(false);
        }, at),
      );
      at += hold;
    });
  };

  useEffect(() => stop, []);

  const chip = (on: boolean) =>
    `min-h-11 cursor-pointer rounded-full border px-4 text-sm transition-colors duration-200 ${on ? "border-amber bg-amber/10 text-amber-soft" : "border-line text-ink hover:border-amber/50"}`;

  return (
    <section className="flex flex-col gap-5">
      <div>
        <h2 className="font-serif text-xl font-semibold">유리구 오브 시안</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          명령 전에는 구 안의 색이 한 방향으로 은은하게 돌며 숨만 쉬고, 명령을 받으면 색 덩어리가 조금 더 크게 움직인다. 아래 버튼으로 상태와 세기를 바꿔 비교한다.
        </p>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-4">
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={play} disabled={playing} className="min-h-11 cursor-pointer rounded-full bg-amber px-5 text-sm font-semibold text-black transition-colors duration-200 hover:bg-amber-soft disabled:cursor-wait disabled:opacity-60">
            {playing ? "재생 중…" : "명령 흐름 재생"}
          </button>
          <span role="status" className="text-sm text-ink-muted">
            지금 상태: <span className="text-ink">{STATES.find((s) => s.id === state)?.label}</span>
          </span>
        </div>
        <div role="group" aria-label="상태" className="flex flex-wrap gap-2">
          {STATES.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={state === s.id}
              onClick={() => {
                stop();
                setState(s.id);
              }}
              className={chip(state === s.id)}
            >
              {s.label}
            </button>
          ))}
        </div>
        <div role="group" aria-label="움직임 세기" className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-ink-muted">움직임 세기</span>
          {GAINS.map((g) => (
            <button key={g.value} type="button" aria-pressed={gain === g.value} onClick={() => setGain(g.value)} className={chip(gain === g.value)}>
              {g.label}
            </button>
          ))}
        </div>
      </div>

      <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {VARIANTS.map((v) => (
          <li key={v.id} data-glass-variant={v.id} className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-surface">
            <div
              className={`grid h-64 place-items-center ${v.light ? "" : "bg-bg"}`}
              style={v.light ? { backgroundImage: "linear-gradient(133deg, rgb(215 223 230) 14%, rgb(237 240 243) 86%)" } : undefined}
            >
              <GlassOrb size={160} state={state} variant={v.id} gain={gain} />
            </div>
            <div className="flex items-end gap-5 border-t border-line px-5 py-4">
              <div className={`grid size-16 shrink-0 place-items-center rounded-xl ${v.light ? "bg-[#e2e7ec]" : "bg-bg"}`}>
                <GlassOrb size={40} state={state} variant={v.id} gain={gain} />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-amber-soft">{v.name}</p>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">{v.note}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
