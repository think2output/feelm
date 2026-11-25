"use client";

import { Clapperboard, Heart } from "lucide-react";
import type { ThemeMovie } from "@/data/themes";
import type { SavedMovie } from "@/lib/useSaved";
import ThemeMovieCard, { ThemeMovieCardSkeleton } from "./ThemeMovieCard";

const primaryBtn =
  "press inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-amber px-5 text-sm font-semibold text-black transition-colors duration-200 hover:bg-amber-soft";

const grid = "grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-3"; // 폰 틀에서는 두 칸, 넓은 화면에서는 폭에 맞춰 늘어난다

type Props = {
  hydrated: boolean;
  saved: SavedMovie[];
  onToggleSave: (m: ThemeMovie) => void;
  onBrowse: () => void; // 빈 화면의 버튼. 1차는 'AI에게 추천받기'였고 여기서는 부모가 갈 곳을 정한다
  browseLabel?: string;
};

// 1차 FEELM '찜한 영화' 화면. 최근에 담은 순서로 보여 준다.
export default function SavedView({ hydrated, saved, onToggleSave, onBrowse, browseLabel = "테마별 영화 보러 가기" }: Props) {
  return (
    <section className="flex flex-col">
      <header className="mb-4 flex flex-col gap-1">
        <h2 className="font-serif text-xl font-semibold">찜한 영화</h2>
        <p className="text-sm text-ink-muted">
          {saved.length ? `${saved.length}편을 담아 두었어요. 최근에 담은 순서로 보여요.` : "마음에 든 영화를 모아 두는 곳이에요."}
        </p>
      </header>

      {!hydrated ? (
        <ul aria-busy="true" aria-label="불러오는 중" className={grid}>
          {Array.from({ length: 4 }, (_, i) => (
            <ThemeMovieCardSkeleton key={i} />
          ))}
        </ul>
      ) : saved.length === 0 ? (
        <div className="grid place-items-center rounded-3xl border border-dashed border-line px-6 py-16 text-center">
          <div className="mb-4 grid size-14 place-items-center rounded-full bg-amber/10 text-amber">
            <Heart size={24} aria-hidden />
          </div>
          <p className="font-medium">아직 찜한 영화가 없어요</p>
          <p className="mt-1.5 max-w-xs text-sm text-ink-muted">영화 카드에서 하트를 누르면 여기에 카드로 쌓여요.</p>
          <div className="mt-5">
            <button type="button" onClick={onBrowse} className={primaryBtn}>
              <Clapperboard size={16} aria-hidden />
              {browseLabel}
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
