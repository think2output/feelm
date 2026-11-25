"use client";

import { useState } from "react";
import { ExternalLink, Heart } from "lucide-react";
import type { CoverMovie, Movie } from "@/data/drafts";

function SaveButton({ title, small = false }: { title: string; small?: boolean }) {
  const [saved, setSaved] = useState(false);
  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={`${title} 찜하기`}
      onClick={() => setSaved((s) => !s)}
      className={`absolute grid cursor-pointer place-items-center rounded-full bg-black/45 backdrop-blur-md transition-colors duration-200 hover:bg-black/65 ${
        small ? "right-[5px] top-[5.5px] size-[30px]" : "right-1.5 top-2 size-11"
      }`}
    >
      <Heart size={small ? 12.4 : 18} aria-hidden className={saved ? "text-amber" : "text-white"} fill={saved ? "currentColor" : "none"} />
    </button>
  );
}

// 포스터(2:3). 이미지가 없으면 갈색→표면색 그라데이션만 남긴다(빈 칸이나 깨진 이미지 아이콘을 보이지 않는다).
export function PosterFill({ movie, className = "" }: { movie: Movie; className?: string }) {
  return (
    <span className={`block bg-gradient-to-br from-[#4a2a1a] to-surface to-50% ${className}`}>
      {movie.poster && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={movie.poster} alt={`${movie.titleKo} 포스터`} draggable={false} className="size-full object-cover" />
      )}
    </span>
  );
}

// 기존 영화 카드(200px): 포스터 + 제목(세리프) + 추천 이유 두 줄 + "보러 가기"
export function MovieCard({ movie }: { movie: Movie }) {
  return (
    <article className="flex w-[200px] flex-col overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="relative h-[300px] overflow-hidden">
        <PosterFill movie={movie} className="absolute inset-0" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />
        {movie.adult && (
          <span role="img" aria-label="청소년 관람불가" className="absolute left-2 top-2 grid size-7 place-items-center rounded-full bg-adult text-xs font-bold leading-none text-white ring-1 ring-white/70">
            19
          </span>
        )}
        {movie.hidden && (
          <span className="absolute bottom-2 left-2 inline-flex items-center rounded-full border border-white/25 bg-black/55 px-2 py-0.5 text-[11px] leading-5 text-white/85 backdrop-blur-md">
            잘 알려지지 않은 영화
          </span>
        )}
        <SaveButton title={movie.titleKo} />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3">
        <h3 className="line-clamp-1 font-serif text-sm font-semibold">{movie.titleKo}</h3>
        <p className="line-clamp-2 text-xs leading-[19.5px] text-ink-muted">{movie.blurb}</p>
        {movie.adult && <p className="text-xs font-medium text-rec">19세 미만 시청 불가</p>}
        <span className="mt-auto flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-line text-xs text-ink">
          보러 가기
          <ExternalLink size={12} aria-hidden />
        </span>
      </div>
    </article>
  );
}

// 새 추천카드: 포스터가 카드 전체를 덮고, 아래쪽이 영화마다 다른 바탕색으로 번지며 제목·이유·버튼이 올라간다.
// 크기와 글자 크기는 Figma 시안 C-2에 놓인 값(165.6×231.8)을 그대로 따랐다.
export function CoverCard({ movie }: { movie: CoverMovie }) {
  const t = movie.tint;
  return (
    <article className="relative h-[232px] w-[166px] shrink-0 overflow-hidden rounded-[11px] bg-surface">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={movie.cover} alt={`${movie.titleKo} 포스터`} draggable={false} className="absolute inset-0 size-full object-cover" />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ backgroundImage: `linear-gradient(180deg, rgb(${t} / 0) 0%, rgb(${t} / 0) 32%, rgb(${t} / 0.86) 55%, rgb(${t} / 0.99) 73%, rgb(${t}) 100%)` }}
      />
      <SaveButton title={movie.titleKo} small />
      <div className="absolute inset-x-0 bottom-0 flex h-[101px] flex-col gap-[5.5px] p-[8.3px]">
        <h3 className="truncate font-serif text-[11px] font-semibold leading-[16.5px]">{movie.titleKo}</h3>
        <p className="overflow-hidden text-[8.3px] leading-[13.5px] text-ink">
          {movie.lines[0]}
          <br />
          {movie.lines[1]}
        </p>
        <span className="flex min-h-[30px] items-center justify-center gap-1 rounded-full border-[0.7px] border-line text-[8.3px] text-ink" style={{ backgroundColor: movie.linkBg }}>
          보러 가기
          <ExternalLink size={8.3} aria-hidden />
        </span>
      </div>
    </article>
  );
}
