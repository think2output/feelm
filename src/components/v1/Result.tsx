"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, Star, ThumbsDown, ThumbsUp } from "lucide-react";
import Orb from "@/components/Orb";
import { ERRORS, type Candidate } from "@/data/v1";
import { FeedbackFields } from "./FeedbackForm";
import FeelCard from "./FeelCard";
import WatchRow from "./WatchRow";

type Props = {
  movie: Candidate;
  /** 웹 배치. 1024px부터 왼쪽에 카드·후기·보러 가기, 오른쪽에 고른 이유와 반응을 둔다 */
  wide?: boolean;
  /** 볼 수 있는 OTT가 하나도 없을 때. 보러 가기 자리에 안내와 '다시 추천받기'가 나온다 */
  noOtt?: boolean;
  /** 고민했던 후보 2~3편 (글로만 보여 준다) */
  considered: Candidate[];
  direction: string;
  /** "지쳐 보여서"처럼, 읽은 마음을 말 걸기 문장에 넣는 말 */
  seems: string;
  onRetry: () => void;
  /** "의견 보내기"를 눌렀을 때 시트를 띄운다(모바일과 좁은 화면). 시트는 화면 전체를 덮어야 해서 부모가 띄운다.
   *  넓은 웹 화면에서는 이것을 부르지 않고, 버튼 바로 아래에 폼이 같은 칸 폭으로 펼쳐진다 */
  onFeedback: (opener: HTMLElement) => void;
};

const ghost = "press inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-line px-4 text-sm text-ink transition-colors duration-200 hover:border-amber/50 hover:text-amber-soft";

// 화면 3: 결과 (딱 1편). 믿을 근거를 먼저, 보러 가기는 그 바로 아래에 둔다.
// 첫 화면: 말 걸기 → 카드(제목 + 평점·상영시간·장르) → 본 사람의 한 줄 → 볼 수 있는 곳(밀어서 고르는 보러 가기)
// 그 아래: 고른 이유 · 줄거리 → 고민했던 후보 → 반응
// 평점과 후기는 없을 수 있다(평가 100명 미만, 리뷰 없음). 없으면 그 자리만 빠지고 배치는 그대로다.
export default function Result({ wide = false, noOtt = false, movie, considered, direction, seems, onRetry, onFeedback }: Props) {
  const [open, setOpen] = useState(false);
  const [feedback, setFeedback] = useState<"like" | "dislike" | null>(null);
  const [formOpen, setFormOpen] = useState(false); // 웹: 의견 폼이 제자리에 펼쳐져 있는지
  const [formKey, setFormKey] = useState(0); // 닫았다 다시 열면 빈 폼으로 시작한다
  const formBox = useRef<HTMLDivElement>(null);
  const formTrigger = useRef<HTMLButtonElement>(null);
  const formId = useId();

  const formSection = useRef<HTMLElement>(null);
  const formUsed = useRef(false);

  const closeForm = () => setFormOpen(false);

  // 폼이 펼쳐지면 "의견 보내기" 글자는 접혀 사라지고 그 자리를 폼이 차지한다. 포커스도 같이 옮긴다:
  // 펼치면 폼으로, 접으면 다시 나타난 "의견 보내기"로. (처음 그릴 때는 아무것도 하지 않는다)
  useEffect(() => {
    if (formOpen) {
      formUsed.current = true;
      formSection.current?.focus({ preventScroll: true });
    } else if (formUsed.current) formTrigger.current?.focus({ preventScroll: true });
  }, [formOpen]);

  const onFeedbackClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    // 넓은 웹 화면: 화면을 덮지 않고, 버튼과 같은 자리·같은 층에서 아래로 펼친다
    if (wide && window.matchMedia("(min-width: 1024px)").matches) {
      setFormKey((k) => k + 1);
      setFormOpen(true);
      return;
    }
    onFeedback(e.currentTarget);
  };

  return (
    <div className={`flex flex-col pb-6 ${wide ? "lg:grid lg:grid-cols-[320px_minmax(0,1fr)] lg:items-start lg:gap-x-8 lg:px-4" : ""}`}>
      <div className={`rise flex items-start gap-3 px-4 pt-2 ${wide ? "lg:col-span-2 lg:px-0" : ""}`}>
        <Orb size={32} state="still" className="mt-1" />
        <p className="font-serif text-lg leading-7">
          지금 마음이 {seems} {direction.replace(/고 싶어요$/, "기 좋은")} 영화를 골랐어요. 어때요?
        </p>
      </div>

      {/* 카드는 떠오르지 않는다: 고르는 과정에서 확정된 카드가 이 자리로 옮겨 와서 그대로 이어진다 */}
      <div className={`mt-4 flex flex-col items-center px-4 ${wide ? "lg:col-start-1 lg:px-0" : ""}`}>
        <FeelCard
          movie={movie}
          className="v1-chosen [view-transition-name:v1-pick]"
          meta={
            <p className="flex flex-wrap items-center gap-x-1.5 text-xs leading-5 text-ink">
              {movie.rating && (
                <>
                  <Star size={13} aria-hidden className="text-amber" fill="currentColor" />
                  <span className="font-semibold">{movie.rating.score}</span>
                  <span className="text-white/75">TMDB {movie.rating.votes} 명</span>
                  <span aria-hidden className="text-white/40">
                    ·
                  </span>
                </>
              )}
              <span>{movie.runtime}분</span>
              <span aria-hidden className="text-white/40">
                ·
              </span>
              <span>{movie.genre}</span>
            </p>
          }
        />

        {movie.review && (
          <figure className="rise mt-3 max-w-[320px] text-center" style={{ "--rise-delay": "0.1s" } as React.CSSProperties}>
            <blockquote className="text-sm leading-relaxed">“{movie.review}”</blockquote>
            <figcaption className="mt-0.5 text-[11px] text-ink-muted">본 사람의 한 줄</figcaption>
          </figure>
        )}
      </div>

      <div className={`rise mt-5 ${wide ? "lg:col-start-1" : ""}`} style={{ "--rise-delay": "0.2s" } as React.CSSProperties}>
        {/* 볼 수 있는 곳이 없으면 안내 상자가 온다. Figma "볼 수 있는 곳 없음 / 안내 상자"와 같은 값: 358×130, 안쪽 여백 16, 모서리 16, 글 14/20, 버튼 높이 44 · 좌우 20 · 간격 12 */}
        {noOtt ? (
          <div role="alert" className="mx-4 rounded-2xl border border-line bg-surface p-4 text-center">
            <p className="text-sm leading-5">{ERRORS.no_ott.message}</p>
            <button type="button" onClick={onRetry} className="press mt-3 inline-flex min-h-11 cursor-pointer items-center rounded-full bg-amber px-5 text-sm font-semibold text-black hover:bg-amber-soft">
              {ERRORS.no_ott.button}
            </button>
          </div>
        ) : (
          <WatchRow otts={movie.otts} title={movie.titleKo} wide={wide} />
        )}
      </div>

      <div className={`mt-6 flex flex-col px-4 ${wide ? "lg:col-start-2 lg:row-span-2 lg:row-start-2 lg:mt-4 lg:px-0" : ""}`}>
        <dl className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-4 text-sm leading-relaxed">
          <div>
            <dt className="text-xs font-medium text-amber-soft">고른 이유</dt>
            <dd className="mt-1">{movie.pickReason}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-amber-soft">줄거리 · {movie.year}년 개봉</dt>
            <dd className="mt-1 text-ink-muted">{movie.overview}</dd>
          </div>
        </dl>

        {/* 고민했던 후보: 선택지가 아니라 고민의 흔적이라 포스터 없이 제목과 뺀 이유만, 눌러도 바뀌지 않는다 */}
        <div className="mt-3 rounded-2xl border border-line">
          <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="flex min-h-12 w-full cursor-pointer items-center justify-between px-4 text-sm text-ink">
            다른 후보도 고민했어요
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
          <div className="flex min-h-11 items-center gap-2" role="group" aria-label="이 추천 어땠어요?">
            {feedback ? (
              <p role="status" className="text-sm text-amber-soft">
                알려 주셔서 고마워요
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
            <button type="button" onClick={onRetry} className="inline-flex min-h-11 cursor-pointer items-center rounded-full px-4 text-sm text-ink-muted transition-colors duration-200 hover:text-ink">
              다시 추천받기
            </button>
          </div>
          {/* 의견 보내기: 모바일은 시트가 뜨고, 넓은 웹 화면은 바로 아래에 폼이 펼쳐진다. 열 때 feedback_form_click 이벤트를 보낸다 */}
          {/* 웹에서 폼이 펼쳐지면 이 글자 버튼은 접혀 사라진다(같은 자리에 폼이 온다). 접혀 있는 동안에는 눌리지도, 포커스가 가지도 않는다 */}
          <div data-open={!formOpen} inert={formOpen} className={wide ? "fb-inline grid" : ""}>
            <div className="min-h-0 overflow-hidden">
              <button
                ref={formTrigger}
                type="button"
                onClick={onFeedbackClick}
                className="inline-flex min-h-11 cursor-pointer items-center rounded-full px-4 text-xs text-ink-muted underline underline-offset-4 transition-colors duration-200 hover:text-ink"
              >
                의견 보내기
              </button>
            </div>
          </div>

          {/* 웹: 제자리 펼침. 높이가 0에서 내용만큼 늘어나며 나타나고, 닫을 때는 같은 길로 접힌다.
              뒤 화면을 가리지 않고 아래 내용을 밀어 내린다. 접혀 있을 때는 포커스가 들어가지 않는다 */}
          {wide && (
            <div
              id={formId}
              ref={formBox}
              data-open={formOpen}
              inert={!formOpen}
              // 다 펼쳐진 뒤에 폼 전체가 화면 안에 들어오게 내려간다(펼쳐지는 중에는 아직 높이가 없어서 움직일 곳을 모른다)
              onTransitionEnd={(e) => {
                if (formOpen && e.target === e.currentTarget && e.propertyName === "grid-template-rows") e.currentTarget.scrollIntoView({ block: "nearest", behavior: "smooth" });
              }}
              className="fb-inline hidden w-full scroll-mb-6 lg:grid"
            >
              <div className="min-h-0 overflow-hidden">
                <section ref={formSection} tabIndex={-1} aria-label="의견 보내기" className="rounded-2xl border border-line bg-surface text-left outline-none">
                  <FeedbackFields key={formKey} onClose={closeForm} movieTitle={movie.titleKo} />
                </section>
              </div>
            </div>
          )}
        </div>

        <p className="mt-8 text-center text-[11px] leading-relaxed text-ink-muted">
          영화 정보와 포스터는 TMDB에서 가져와요.
          <br />
          This product uses the TMDB API but is not endorsed or certified by TMDB.
        </p>
      </div>
    </div>
  );
}
