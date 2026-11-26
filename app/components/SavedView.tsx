"use client";

import { Clapperboard, Heart } from "lucide-react";
import { copy } from "@/content/copy";
import type { SavableMovie, SavedMovie } from "@/lib/client/saved";
import ThemeMovieCard, { ThemeMovieCardSkeleton } from "./ThemeMovieCard";

const grid = "grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-3"; // 폰에서는 두 칸, 넓은 화면에서는 폭에 맞춰 늘어난다

type Props = {
  /** 브라우저 저장소를 읽을 준비가 됐는지. 준비 전에는 뼈대를 보여 준다 */
  ready: boolean;
  saved: SavedMovie[];
  onToggleSave: (m: SavableMovie) => void;
  /** 빈 화면의 버튼을 눌렀을 때 (테마 탭으로 간다) */
  onBrowse: () => void;
};

// 찜 탭 (v1 시안): 찜한 영화를 최근에 담은 순서로 보여 준다. 이 브라우저에만 저장된다
export default function SavedView({ ready, saved, onToggleSave, onBrowse }: Props) {
  return (
    <section className="flex flex-col">
      <header className="mb-4 flex flex-col gap-1">
        <h1 className="font-serif text-xl font-semibold">{copy.saved.title}</h1>
        <p className="text-sm text-ink-muted">{saved.length ? copy.saved.count(saved.length) : copy.saved.guide}</p>
      </header>

      {!ready ? (
        <ul aria-busy="true" aria-label={copy.saved.loading} className={grid}>
          {Array.from({ length: 4 }, (_, i) => (
            <ThemeMovieCardSkeleton key={i} />
          ))}
        </ul>
      ) : saved.length === 0 ? (
        <div className="grid place-items-center rounded-3xl border border-dashed border-line px-6 py-16 text-center">
          <div className="mb-4 grid size-14 place-items-center rounded-full bg-amber/10 text-amber">
            <Heart size={24} aria-hidden />
          </div>
          <p className="font-medium">{copy.saved.emptyTitle}</p>
          <p className="mt-1.5 max-w-xs text-sm text-ink-muted">{copy.saved.emptyGuide}</p>
          <div className="mt-5">
            <button
              type="button"
              onClick={onBrowse}
              className="home-press inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-amber px-5 text-sm font-semibold text-black hover:bg-amber-soft"
            >
              <Clapperboard size={16} aria-hidden />
              {copy.saved.browse}
            </button>
          </div>
        </div>
      ) : (
        <ul className={grid}>
          {[...saved]
            .sort((a, b) => b.savedAt - a.savedAt)
            .map((m, i) => (
              <ThemeMovieCard key={m.id} movie={m} saved onToggleSave={onToggleSave} index={i} />
            ))}
        </ul>
      )}
    </section>
  );
}
