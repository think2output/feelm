import Link from "next/link";
import Orb, { type OrbState } from "@/components/Orb";
import GlassOrbLab from "./GlassOrbLab";

const STATES: { state: OrbState; label: string; note: string }[] = [
  { state: "idle", label: "idle", note: "대기 · 기본 속도" },
  { state: "listening", label: "listening", note: "듣는 중 · 2.2배, 1.08배 커짐" },
  { state: "thinking", label: "thinking", note: "영화를 찾는 중 · 5배, 0.9배 작아짐" },
  { state: "speaking", label: "speaking", note: "답하는 중 · 2.6배" },
  { state: "still", label: "still", note: "지난 답변 옆 · 정지" },
];

// 오브 확인용 화면: 상태 5개를 나란히 놓고 크기별로도 본다. 사용자 화면에는 연결하지 않는다.
export default function OrbPreview() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-5xl flex-col gap-10 px-6 py-10">
      <div>
        <Link href="/drafts" className="text-sm text-ink-muted underline-offset-4 hover:text-ink hover:underline">
          ← 시안 목록
        </Link>
        <h1 className="mt-3 font-serif text-2xl font-semibold">오브 상태 확인</h1>
        <p className="mt-2 text-sm text-ink-muted">원본(movie_film)의 Orb.tsx와 .orb 스타일을 그대로 옮긴 것. 상태마다 도는 속도와 크기만 달라진다.</p>
      </div>

      <GlassOrbLab />

      <h2 className="font-serif text-xl font-semibold">기존 오브 (movie_film 원본)</h2>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-5">
        {STATES.map(({ state, label, note }) => (
          <li key={state} data-orb-state={state} className="flex min-w-0 flex-col items-center gap-4 rounded-2xl border border-line bg-surface px-3 py-8 text-center">
            <Orb size={96} state={state} />
            <div>
              <p className="text-sm font-medium text-amber-soft">{label}</p>
              <p className="mt-1 text-xs leading-relaxed text-ink-muted">{note}</p>
            </div>
          </li>
        ))}
      </ul>

      <section>
        <h2 className="text-sm font-medium text-ink-muted">크기별 (idle)</h2>
        <div className="mt-4 flex flex-wrap items-end gap-8 rounded-2xl border border-line bg-surface p-8">
          {[32, 40, 64, 120, 160].map((size) => (
            <div key={size} className="flex flex-col items-center gap-3">
              <Orb size={size} />
              <span className="text-xs text-ink-muted">{size}px</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
