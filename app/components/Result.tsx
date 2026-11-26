"use client";

import { useState, type CSSProperties } from "react";
import { ChevronDown, Star, ThumbsDown, ThumbsUp } from "lucide-react";
import type { Provider, RecommendSuccess } from "@/types/api";
import { copy } from "@/content/copy";
import FeelCard from "./FeelCard";
import Orb from "./Orb";
import WatchRow from "./WatchRow";

type Props = {
  result: RecommendSuccess;
  onGo: (provider: Provider) => void;
  onRetry: () => void;
  /** 좋아요·싫어요를 눌렀을 때 (GA feedback_like / feedback_dislike) */
  onFeedback: (kind: Feedback) => void;
  /** 고민했던 후보 2~3편. 서버가 아직 주지 않아서, 값이 올 때만 칸이 나온다 */
  considered?: Considered[];
  /** 고민했던 후보를 펼쳤을 때 (GA candidates_expand) */
  onExpand?: () => void;
};

export type Feedback = "like" | "dislike";
export type Considered = { title: string; reason: string };

const ghost =
  "home-press inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-line px-4 text-sm text-ink hover:border-amber/50 hover:text-amber-soft";

const MIN_VOTES = 100; // 평가한 사람이 이보다 적으면 평점을 숨긴다 (설계 문서 화면 3)
const delay = (s: number) => ({ "--rise-delay": `${s}s` }) as CSSProperties;
const dot = (
  <span aria-hidden className="text-white/40">
    ·
  </span>
);

// "1.8만", "3,200"처럼 평가한 사람 수를 읽기 쉽게 줄인다
function formatVotes(n: number) {
  if (n >= 10_000) return `${(n / 10_000).toFixed(1).replace(/\.0$/, "")}${copy.result.tenThousand}`;
  return n.toLocaleString("ko-KR");
}

// 결과 (딱 1편, v1 시안의 배치). 믿을 근거를 먼저 보여 주고 보러 가기는 그 바로 아래에 둔다.
// 폰: 말 걸기 → 카드(제목 + 평점·상영시간·장르) → 볼 수 있는 곳(밀어서 고르는 보러 가기) → 고른 이유·줄거리 → 다시 추천받기
// 넓은 화면(1024px~): 왼쪽에 카드와 보러 가기, 오른쪽에 고른 이유부터 나머지.
// 평점·상영시간은 없을 수 있다. 없으면 그 자리만 빠지고 배치는 그대로다.
// 그 아래: 고민했던 후보(접어 둠) → 좋아요·싫어요.
// 시안에 있는 본 사람의 한 줄은 서버 약속이 생기면 넣는다 (설계 문서 "공개 뒤").
export default function Result({ result, onGo, onRetry, onFeedback, considered = [], onExpand }: Props) {
  const [open, setOpen] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const m = result.movie;

  const give = (kind: Feedback) => {
    setFeedback(kind);
    onFeedback(kind);
  };
  const showRating = m.rating !== null && m.vote_count >= MIN_VOTES;

  return (
    <div className="flex flex-col pb-6 lg:grid lg:grid-cols-[320px_minmax(0,1fr)] lg:items-start lg:gap-x-8 lg:px-4">
      {/* 말 걸기 (AI가 쓴 문장). 작은 오브가 말하는 것처럼 왼쪽에 둔다 */}
      <div className="home-rise flex items-start gap-3 px-4 pt-2 lg:col-span-2 lg:px-0">
        <span className="mt-1 shrink-0">
          <Orb size={32} />
        </span>
        <p className="font-serif text-lg leading-7">{result.message}</p>
      </div>

      <div className="mt-4 flex flex-col items-center px-4 lg:col-start-1 lg:px-0">
        <FeelCard
          title={m.title}
          posterPath={m.poster_path}
          adultOnly={m.adult_only}
          className="home-chosen [view-transition-name:home-pick]"
          meta={
            <p className="flex items-center gap-x-1.5 text-xs leading-5 text-ink">
              {showRating && (
                <>
                  <Star size={13} aria-hidden className="shrink-0 text-amber" fill="currentColor" />
                  <span className="font-semibold">{m.rating!.toFixed(1)}</span>
                  <span className="shrink-0 text-white/75">
                    {copy.result.ratingSource} {formatVotes(m.vote_count)} {copy.result.votesUnit}
                  </span>
                  {(m.runtime !== null || m.genres.length > 0) && dot}
                </>
              )}
              {m.runtime !== null && (
                <>
                  <span className="shrink-0">
                    {m.runtime}
                    {copy.result.runtimeUnit}
                  </span>
                  {m.genres.length > 0 && dot}
                </>
              )}
              {/* 한 줄에 들어가는 만큼만: 장르는 대표 하나 */}
              {m.genres.length > 0 && <span className="truncate">{m.genres[0]}</span>}
            </p>
          }
        />
      </div>

      <div className="home-rise mt-5 lg:col-start-1" style={delay(0.2)}>
        <WatchRow providers={m.providers} title={m.title} onGo={onGo} />
      </div>

      <div className="mt-6 flex flex-col px-4 lg:col-start-2 lg:row-span-2 lg:row-start-2 lg:mt-4 lg:px-0">
        <dl className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-4 text-sm leading-relaxed">
          <div>
            <dt className="text-xs font-medium text-amber-soft">{copy.result.reason}</dt>
            <dd className="mt-1">{m.reason}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-amber-soft">
              {copy.result.overview} · {m.year}
              {copy.result.yearSuffix}
            </dt>
            <dd className="mt-1 text-ink-muted">{m.overview}</dd>
          </div>
        </dl>

        {/* 고민했던 후보: 선택지가 아니라 고민의 흔적이라 포스터 없이 제목과 뺀 이유만, 눌러도 바뀌지 않는다 */}
        {considered.length > 0 && (
          <div className="mt-3 rounded-2xl border border-line">
            <button
              type="button"
              aria-expanded={open}
              onClick={() => {
                if (!open) onExpand?.();
                setOpen((o) => !o);
              }}
              className="flex min-h-12 w-full cursor-pointer items-center justify-between px-4 text-sm text-ink"
            >
              {copy.result.considered}
              <ChevronDown size={18} aria-hidden className={`text-ink-muted transition-transform duration-300 motion-reduce:transition-none ${open ? "rotate-180" : ""}`} />
            </button>
            {open && (
              <ul className="flex flex-col gap-3 px-4 pb-4 text-sm leading-relaxed">
                {considered.map((c) => (
                  <li key={c.title}>
                    <span className="font-medium">〈{c.title}〉</span> <span className="text-ink-muted">{c.reason}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        <div className="mt-6 flex flex-col items-center gap-3">
          <div className="flex min-h-11 items-center gap-2" role="group" aria-label={copy.result.feedback.label}>
            {feedback ? (
              <p role="status" className="text-sm text-amber-soft">
                {copy.result.feedback.thanks}
              </p>
            ) : (
              <>
                <button type="button" onClick={() => give("like")} className={ghost}>
                  <ThumbsUp size={16} aria-hidden />
                  {copy.result.feedback.like}
                </button>
                <button type="button" onClick={() => give("dislike")} className={ghost}>
                  <ThumbsDown size={16} aria-hidden />
                  {copy.result.feedback.dislike}
                </button>
              </>
            )}
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            <button type="button" onClick={onRetry} className="inline-flex min-h-11 cursor-pointer items-center rounded-full px-4 text-sm text-ink-muted transition-colors duration-200 hover:text-ink">
              {copy.result.retry}
            </button>
          </div>
        </div>

        {/* TMDB 출처 표시 (필수) */}
        <p className="mt-8 text-center text-[11px] leading-relaxed text-ink-muted">
          {copy.result.tmdb}
          <br />
          <span lang="en">{copy.result.tmdbNotice}</span>
        </p>
      </div>
    </div>
  );
}
