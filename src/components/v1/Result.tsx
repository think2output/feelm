"use client";

import { useState } from "react";
import { ChevronDown, ExternalLink, Star, ThumbsDown, ThumbsUp } from "lucide-react";
import Orb from "@/components/Orb";
import { WATCH_ON, type Candidate } from "@/data/v1";
import FeelCard from "./FeelCard";

type Props = {
  movie: Candidate;
  /** 고민했던 후보 2~3편 (글로만 보여 준다) */
  considered: Candidate[];
  direction: string;
  adjective: string;
  onRetry: () => void;
  onWatched: () => void;
};

const ghost = "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-line px-4 text-sm text-ink transition-colors duration-200 hover:border-amber/50 hover:text-amber-soft";

// 화면 3: 결과 (딱 1편). 위에서부터 말 걸기 → 카드와 "보러 가기" → 이유·평점·후기·줄거리 → 고민했던 후보 → 반응.
// OTT는 따로 고르게 하지 않는다. "보러 가기"가 그 영화를 볼 수 있는 OTT로 바로 넘어간다.
// 결정에 필요한 것(영화와 보러 가기)이 스크롤 없이 첫 화면에 들어오게 했다.
export default function Result({ movie, considered, direction, adjective, onRetry, onWatched }: Props) {
  const [open, setOpen] = useState(false);
  const [feedback, setFeedback] = useState<"like" | "dislike" | null>(null);

  return (
    <div className="flex flex-col px-4 pb-6">
      <div className="rise flex items-start gap-3 pt-2">
        <Orb size={32} state="still" className="mt-1" />
        <p className="font-serif text-lg leading-7">
          너 지금 {adjective} 마음인 것 같아서, {direction.replace(/고 싶어$/, "기 좋은").replace(/싶어$/, "좋은")} 영화를 골랐어. 어때?
        </p>
      </div>

      <div className="rise mt-5 flex flex-col items-center" style={{ "--rise-delay": "0.1s" } as React.CSSProperties}>
        <FeelCard movie={movie} className="v1-chosen">
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-amber text-sm font-semibold text-black transition-colors duration-200 hover:bg-amber-soft"
          >
            {WATCH_ON}에서 보러 가기
            <ExternalLink size={14} aria-hidden />
            <span className="sr-only">(새 창)</span>
          </a>
        </FeelCard>

        <p className="mt-3 text-xs text-ink-muted">
          {movie.year} · {movie.genre} · {movie.runtime}분 · JustWatch 제공
        </p>
      </div>

      <dl className="rise mt-6 flex flex-col gap-4 rounded-2xl border border-line bg-surface p-4 text-sm leading-relaxed" style={{ "--rise-delay": "0.2s" } as React.CSSProperties}>
        <div>
          <dt className="text-xs font-medium text-amber-soft">고른 이유</dt>
          <dd className="mt-1">{movie.pickReason}</dd>
        </div>
        <div>
          <dt className="text-xs font-medium text-amber-soft">평점</dt>
          <dd className="mt-1 flex items-center gap-1.5">
            TMDB {movie.rating.votes} 명 평가
            <Star size={14} aria-hidden className="text-amber" fill="currentColor" />
            {movie.rating.score}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium text-amber-soft">본 사람의 한 줄</dt>
          <dd className="mt-1">“{movie.review}”</dd>
        </div>
        <div>
          <dt className="text-xs font-medium text-amber-soft">줄거리</dt>
          <dd className="mt-1 text-ink-muted">{movie.overview}</dd>
        </div>
      </dl>

      {/* 고민했던 후보: 선택지가 아니라 고민의 흔적이라 포스터 없이 제목과 뺀 이유만, 눌러도 바뀌지 않는다 */}
      <div className="mt-3 rounded-2xl border border-line">
        <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="flex min-h-12 w-full cursor-pointer items-center justify-between px-4 text-sm text-ink">
          다른 후보도 고민했어
          <ChevronDown size={18} aria-hidden className={`text-ink-muted transition-transform duration-300 motion-reduce:transition-none ${open ? "rotate-180" : ""}`} />
        </button>
        {open && (
          <ul className="flex flex-col gap-3 px-4 pb-4 text-sm leading-relaxed">
            {considered.map((c) => (
              <li key={c.id}>
                <span className="font-medium">〈{c.titleKo}〉</span> <span className="text-ink-muted">{c.skipReason}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-6 flex flex-col items-center gap-3">
        <div className="flex min-h-11 items-center gap-2" role="group" aria-label="이 추천 어땠어?">
          {feedback ? (
            <p role="status" className="text-sm text-amber-soft">
              알려줘서 고마워
            </p>
          ) : (
            <>
              <button type="button" onClick={() => setFeedback("like")} className={ghost}>
                <ThumbsUp size={16} aria-hidden />
                좋아요
              </button>
              <button type="button" onClick={() => setFeedback("dislike")} className={ghost}>
                <ThumbsDown size={16} aria-hidden />
                싫어요
              </button>
            </>
          )}
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          <button type="button" onClick={onWatched} className={ghost}>
            다 봤어요
          </button>
          <button type="button" onClick={onRetry} className="inline-flex min-h-11 cursor-pointer items-center rounded-full px-4 text-sm text-ink-muted transition-colors duration-200 hover:text-ink">
            다시 추천받기
          </button>
        </div>
      </div>

      <p className="mt-8 text-center text-[11px] leading-relaxed text-ink-muted">
        영화 정보와 포스터는 TMDB에서 가져와요.
        <br />
        This product uses the TMDB API but is not endorsed or certified by TMDB.
      </p>
    </div>
  );
}
