"use client";

import { Heart } from "lucide-react";
import type { ThemeMovie } from "@/data/themes";
import s from "./theme.module.css";

// 1차 MovieCard에서 '보러 가기' 버튼, 청소년 관람불가·숨은 명작 표시를 뺐다.
// 로딩 뼈대도 같은 모양(포스터 2:3 + 제목 + 소개 2줄)이라 불러온 뒤 레이아웃이 움직이지 않는다
export function ThemeMovieCardSkeleton() {
  return (
    <li className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-surface" aria-hidden>
      <div className="aspect-[2/3] w-full animate-pulse bg-surface-2" />
      <div className="flex flex-col gap-2 p-3">
        <div className="h-4 w-3/4 animate-pulse rounded bg-surface-2" />
        <div className="h-3 w-full animate-pulse rounded bg-surface-2" />
        <div className="h-3 w-2/3 animate-pulse rounded bg-surface-2" />
      </div>
    </li>
  );
}

type Props = { movie: ThemeMovie; saved: boolean; onToggleSave: (movie: ThemeMovie) => void; index?: number };

export default function ThemeMovieCard({ movie, saved, onToggleSave, index = 0 }: Props) {
  return (
    <li
      style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}
      className={`${s.cardIn} group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors duration-300 hover:border-amber/40`}
    >
      <div className="relative aspect-[2/3] overflow-hidden bg-gradient-to-br from-[#4a2a1a] to-[#1a1a1c]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={movie.poster}
          alt={`${movie.titleKo} 포스터`}
          loading="lazy"
          className="size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-105"
        />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />
        <button
          type="button"
          aria-pressed={saved}
          aria-label={`${movie.titleKo} 찜하기`}
          onClick={() => onToggleSave(movie)}
          className="press absolute right-2 top-2 grid size-11 cursor-pointer place-items-center rounded-full bg-black/45 backdrop-blur-md transition-colors duration-200 hover:bg-black/65"
        >
          <Heart size={18} aria-hidden className={saved ? "text-amber" : "text-white"} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-3">
        <h3 className="line-clamp-1 font-serif text-sm font-semibold">{movie.titleKo}</h3>
        <p className="line-clamp-2 text-xs leading-relaxed text-ink-muted">{movie.blurb}</p>
      </div>
    </li>
  );
}
