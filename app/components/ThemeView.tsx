"use client";

import { useState } from "react";
import { copy } from "@/content/copy";
import type { SavableMovie } from "@/lib/client/saved";
import { THEMES, sampleThemeMovies } from "./navDummy";
import ThemeMovieCard from "./ThemeMovieCard";

const grid = "grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-3"; // 폰에서는 두 칸, 넓은 화면에서는 폭에 맞춰 늘어난다

type Props = { isSaved: (id: number) => boolean; onToggleSave: (m: SavableMovie) => void };

// 테마 탭 (v1 시안): 테마 칩을 고르면 그 테마의 영화 카드가 나온다.
// ⚠️ 테마와 영화 목록은 모두 더미 데이터다 (navDummy.ts). 서버·TMDB를 부르지 않는다.
export default function ThemeView({ isSaved, onToggleSave }: Props) {
  const [themeId, setThemeId] = useState(THEMES[0].id);
  const theme = THEMES.find((t) => t.id === themeId) ?? THEMES[0];
  const movies = sampleThemeMovies(theme.id);

  return (
    <section className="flex flex-col">
      <header className="mb-4 flex flex-col gap-1">
        <h1 className="font-serif text-xl font-semibold">{copy.theme.title}</h1>
        <p className="text-sm text-ink-muted">{theme.desc}</p>
      </header>

      <div role="tablist" aria-label={copy.theme.pickLabel} className="no-scrollbar -mx-1 mb-5 flex gap-2 overflow-x-auto px-1 pb-1">
        {THEMES.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={t.id === theme.id}
            onClick={() => setThemeId(t.id)}
            className={`home-press min-h-11 shrink-0 cursor-pointer rounded-full border px-4 text-sm ${
              t.id === theme.id ? "border-amber/60 bg-amber/15 font-medium text-amber-soft" : "border-line bg-surface/70 text-ink-muted hover:border-amber/40 hover:text-ink"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <ul className={grid}>
        {movies.map((m, i) => (
          <ThemeMovieCard key={`${theme.id}-${m.id}`} movie={m} saved={isSaved(m.id)} onToggleSave={onToggleSave} index={i} />
        ))}
      </ul>

      <p className="mt-5 text-center text-[11px] leading-relaxed text-ink-muted">{copy.nav.sampleNote}</p>
    </section>
  );
}
