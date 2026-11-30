"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Ban, ChevronDown, ChevronRight, Feather, Info, MessageCircle, RefreshCw, Star, ThumbsUp, Timer, Waves } from "lucide-react";
import FaceIcon from "./FaceIcon";
import Orb from "@/components/Orb";
import { CONSIDERED, DIRECTION_KIND, ERRORS, OTTS, RESULT_INTRO, type Candidate, type OttId } from "@/data/v1";
import { AUDIENCE, AUDIENCE_SOURCE, AUDIENCE_SOURCE_LABEL, AUDIENCE_TITLE } from "@/data/v1-audience";
import { FeedbackFields } from "./FeedbackForm";
import FeelCard from "./FeelCard";
import WatchRow from "./WatchRow";

type Props = {
  movie: Candidate;
  /** 웹 배치. 1024px부터 왼쪽에 카드·후기·보러 가기, 오른쪽에 고른 이유와 반응을 둔다 */
  wide?: boolean;
  /** 볼 수 있는 OTT가 하나도 없을 때. 보러 가기 자리에 안내와 '다른 영화 추천'이 나온다 */
  noOtt?: boolean;
  /** 고민했던 후보 2~4편. 줄을 누르면 펼쳐지고, "이 영화로 볼게요"로 결과의 영화를 바꿀 수 있다 */
  considered: Candidate[];
  /** 후보를 결과의 영화로 바꾼다. 없으면 후보는 글로만 보인다 */
  onSwap?: (id: string) => void;
  /** 이미 한 번 바꾼 뒤라면 처음 추천했던 영화의 id. 그 줄에는 뺀 이유 대신 "처음에 골라 드린 영화예요"가 붙는다 */
  firstPickId?: string;
  direction: string;
  /** 첫 화면에서 고른 내 OTT. 보러 가기에서 맨 앞에 오고 "내 OTT"로 읽힌다 */
  myOtts: OttId[];
  /** 다른 영화 추천 */
  onRetry: () => void;
  /** "의견 보내기"를 눌렀을 때 시트를 띄운다(모바일과 좁은 화면). 시트는 화면 전체를 덮어야 해서 부모가 띄운다.
   *  넓은 웹 화면에서는 이것을 부르지 않고, 버튼 바로 아래에 폼이 같은 칸 폭으로 펼쳐진다 */
  onFeedback: (opener: HTMLElement) => void;
  /** 보여 주고 고르게 하는 흐름(/v1/show)에서만 넘긴다. 결과 바로 아래에서 반응으로 좁혀 가는 칸이 나온다.
   *  옮길 곳이 없는 반응은 undefined라 버튼이 잠긴다 */
  tune?: {
    lighter?: () => void;
    deeper?: () => void;
    shorter?: () => void;
    /** 같은 감정의 다른 방향 칩 */
    others: string[];
    onDirection: (dir: string) => void;
  };
};

const tuneBtn = `press flex min-h-11 items-center justify-center gap-1.5 rounded-full border px-2 text-[13px] font-medium enabled:cursor-pointer enabled:border-white/15 enabled:text-ink enabled:hover:border-amber/50 enabled:hover:text-amber-soft disabled:border-white/10 disabled:text-ink-muted disabled:opacity-50`;

// 반응 카드 세 칸(배포 사이트와 같은 모양): 아이콘 위, 글자 아래. 하나를 고르면 고른 칸만 켜지고 나머지 반응 칸은 잠긴다
const react = (state: "idle" | "on" | "off") =>
  `press flex min-h-[68px] flex-col items-center justify-center gap-2 rounded-2xl border px-1 py-3 text-center text-[13px] font-medium leading-tight ${
    state === "on" ? "border-amber bg-amber/10 text-amber-soft" : state === "off" ? "border-white/10 text-ink-muted opacity-50" : "cursor-pointer border-white/15 text-ink hover:border-amber/50 hover:text-amber-soft"
  }`;

// 화면 3: 결과 (딱 1편). 믿을 근거를 먼저, 보러 가기는 그 바로 아래에 둔다.
// 2026-11-27 배포 사이트(feelm-movie.vercel.app)에 맞춤:
//   말 걸기는 AI가 쓴 한 문장(시안은 방향 종류별 예시), "본 사람의 한 줄"은 없음, 내 OTT가 보러 가기 맨 앞,
//   반응은 "추천 만족해요 · 이 영화 제외하기 · 다른 영화 추천" 세 칸 + "서비스 의견 남기기".
// 첫 화면: 말 걸기 → 카드(제목 + 평점·상영시간·장르) → 볼 수 있는 곳(밀어서 고르는 보러 가기)
// 그 아래: 고른 이유 · 줄거리 → 고민했던 후보 → 반응
// 평점은 없을 수 있다(평가 100명 미만). 없으면 그 자리만 빠지고 배치는 그대로다.
export default function Result({ wide = false, noOtt = false, movie, considered, onSwap, firstPickId, direction, myOtts, onRetry, onFeedback, tune }: Props) {
  const [open, setOpen] = useState(false);
  const [feedback, setFeedback] = useState<"like" | "dislike" | null>(null);
  const [formOpen, setFormOpen] = useState(false); // 웹: 의견 폼이 제자리에 펼쳐져 있는지
  const [formKey, setFormKey] = useState(0); // 닫았다 다시 열면 빈 폼으로 시작한다
  const formBox = useRef<HTMLDivElement>(null);
  const formTrigger = useRef<HTMLButtonElement>(null);
  const formId = useId();
  const [tip, setTip] = useState(false); // 관객 반응 출처 말풍선: 폰에서는 눌러서 연다(웹은 올리거나 탭 키로 가도 뜬다)
  const tipBox = useRef<HTMLSpanElement>(null);
  const tipId = useId();

  // 말풍선이 열려 있으면 바깥을 누르거나 Esc로 닫는다
  useEffect(() => {
    if (!tip) return;
    const out = (e: PointerEvent) => { if (!tipBox.current?.contains(e.target as Node)) setTip(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setTip(false); };
    document.addEventListener("pointerdown", out);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", out); document.removeEventListener("keydown", esc); };
  }, [tip]);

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
    /* 웹: 오른쪽 칸(고른 이유·후보·반응)이 길어져도 왼쪽의 카드와 보러 가기는 제자리에 있어야 한다(11/30 태오).
        남는 높이를 맨 아래 빈 줄(1fr)이 가져가게 해서, 후보 칸을 펼쳐도 왼쪽 줄들이 늘어나지 않는다 */
    <div className={`flex flex-col pb-6 ${wide ? "lg:grid lg:grid-cols-[320px_minmax(0,1fr)] lg:grid-rows-[auto_auto_auto_auto_1fr] lg:items-start lg:gap-x-8 lg:px-4" : ""}`}>
      <div className={`rise flex items-start gap-3 px-4 pt-2 ${wide ? "lg:col-span-2 lg:px-0" : ""}`}>
        <Orb size={32} state="still" className="mt-1" />
        <p className="font-serif text-lg leading-7">{RESULT_INTRO[DIRECTION_KIND[direction] ?? "rest"]}</p>
      </div>

      {/* 카드는 떠오르지 않는다: 고르는 과정에서 확정된 카드가 이 자리로 옮겨 와서 그대로 이어진다 */}
      <div className={`mt-4 flex flex-col items-center px-4 ${wide ? "lg:col-start-1 lg:px-0" : ""}`}>
        {/* 앰비언트 글로우: 포스터를 흐리게 번지게 해서 카드 뒤에 깐다. 영화마다 빛 색이 달라지고, 카드가 자리를 잡은 뒤에 천천히 켜져서 숨 쉬듯 움직인다.
            카드 밖의 형제 요소라서, 고르는 과정에서 카드가 옮겨 오는 움직임(v1-pick)에는 섞이지 않는다 */}
        <div className="relative">
          <span key={movie.id} aria-hidden className="v1-ambient" style={{ backgroundImage: `url(${movie.cover})` }} />
        <FeelCard
          movie={movie}
          className="v1-chosen-line [view-transition-name:v1-pick]"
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
        </div>
      </div>

      <div className={`rise mt-5 ${wide ? "lg:col-start-1" : ""}`} style={{ "--rise-delay": "0.2s" } as React.CSSProperties}>
        {/* 볼 수 있는 곳이 없으면 안내 상자가 온다. Figma "볼 수 있는 곳 없음 / 안내 상자"와 같은 값: 358×130, 안쪽 여백 16, 모서리 16, 글 14/20, 버튼 높이 44 · 좌우 20 · 간격 12 */}
        {noOtt ? (
          <div role="alert" className="mx-4 rounded-2xl border border-line bg-surface p-4 text-center">
            <p className="text-sm leading-5">{ERRORS.no_provider.message}</p>
            <button type="button" onClick={onRetry} className="press mt-3 inline-flex min-h-11 cursor-pointer items-center rounded-full bg-amber px-5 text-sm font-semibold text-black hover:bg-amber-soft">
              {ERRORS.no_provider.button}
            </button>
          </div>
        ) : (
          // 내 OTT에 있는 곳이 맨 앞에 온다(배포 사이트와 같다)
          <>
            {/* 고른 OTT에 없어서 다른 OTT로 넓혀졌을 때만(OTT를 하나 이상 골랐고, 이 영화가 그중 어디에도 없을 때) 이유를 먼저 알린다 */}
            {myOtts.length > 0 && !movie.otts.some((id) => myOtts.includes(id)) && (
              <p role="note" className="mx-4 mb-3 text-sm leading-5 text-ink">
                고른 곳엔 없어서, {movie.otts.map((id) => OTTS[id].name).join("·")}에서 볼 수 있는 영화로 찾았어요.
              </p>
            )}
            {/* 내 OTT에 있는 곳이 맨 앞에 온다(배포 사이트와 같다) */}
            <WatchRow otts={[...movie.otts].sort((a, b) => Number(myOtts.includes(b)) - Number(myOtts.includes(a)))} mine={myOtts} title={movie.titleKo} wide={wide} />
          </>
        )}
      </div>

      {/* 좁혀 가기(show 흐름): 원하는 걸 말로 하긴 어려워도 "이건 조금 아니야"는 바로 안다. 보여 준 1편에 반응해서 다음 1편을 고른다 */}
      {tune && (
        <section aria-labelledby="tune-q" className={`rise mt-6 px-4 ${wide ? "lg:col-start-1 lg:px-0" : ""}`} style={{ "--rise-delay": "0.28s" } as React.CSSProperties}>
          <p id="tune-q" className="text-sm text-ink-muted">
            조금 다르면 바로 바꿔 드릴게요
          </p>
          <div role="group" aria-labelledby="tune-q" className="mt-3 grid grid-cols-3 gap-2">
            <button type="button" disabled={!tune.lighter} onClick={tune.lighter} className={tuneBtn}>
              <Feather size={15} aria-hidden />더 가볍게
            </button>
            <button type="button" disabled={!tune.deeper} onClick={tune.deeper} className={tuneBtn}>
              <Waves size={15} aria-hidden />더 깊게
            </button>
            <button type="button" disabled={!tune.shorter} onClick={tune.shorter} className={tuneBtn}>
              <Timer size={15} aria-hidden />짧은 걸로
            </button>
          </div>
          {tune.others.length > 0 && (
            <>
              <p id="tune-dir" className="mt-5 text-sm text-ink-muted">
                이런 쪽은 어때요?
              </p>
              <ul aria-labelledby="tune-dir" className="mt-3 flex flex-wrap gap-2">
                {tune.others.map((d) => (
                  <li key={d}>
                    <button
                      type="button"
                      onClick={() => tune.onDirection(d)}
                      className="press flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-surface/70 px-3.5 text-sm text-ink hover:border-amber/50 hover:text-amber-soft"
                    >
                      {DIRECTION_KIND[d] && <FaceIcon kind={DIRECTION_KIND[d]} size={20} />}
                      {d}
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      )}

      <div className={`mt-6 flex flex-col px-4 ${wide ? "lg:col-start-2 lg:row-start-2 lg:row-end-[-1] lg:mt-4 lg:px-0" : ""}`}>
        <dl className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-4 text-sm leading-relaxed">
          <div>
            <dt className="text-xs font-medium text-amber-soft">고른 이유</dt>
            <dd className="mt-1">{movie.pickReason}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-amber-soft">줄거리 · {movie.year}년 개봉</dt>
            <dd className="mt-1 text-ink-muted">{movie.overview}</dd>
          </div>
          {/* 관객 반응(시안): 유튜브 리뷰 댓글을 AI가 요약한 2~3줄. 댓글이 없는 영화는 칸이 통째로 숨겨진다 */}
          {AUDIENCE[movie.id] && (
            <div>
              {/* 출처는 제목 옆 아이콘의 말풍선으로 옮겼다. 아이콘은 작게 보이지만 누르는 영역은 44px이다 */}
              <dt className="flex items-center gap-1.5 text-xs font-medium text-amber-soft">
                {AUDIENCE_TITLE}
                <span ref={tipBox} className="group relative inline-flex">
                  <button
                    type="button"
                    aria-label={AUDIENCE_SOURCE_LABEL}
                    aria-describedby={tipId}
                    aria-expanded={tip}
                    onClick={() => setTip((v) => !v)}
                    onBlur={() => setTip(false)}
                    className="relative flex size-4 cursor-pointer items-center justify-center rounded-full text-ink-muted before:absolute before:-inset-3.5 before:content-[''] hover:text-ink"
                  >
                    <Info size={14} aria-hidden />
                  </button>
                  <span
                    id={tipId}
                    role="tooltip"
                    className={`pointer-events-none absolute left-1/2 top-full z-10 mt-2 w-max max-w-[200px] -translate-x-1/2 rounded-lg border border-line bg-surface-2 px-2.5 py-1.5 text-[11px] font-normal leading-4 text-ink shadow-lg transition-opacity duration-150 motion-reduce:transition-none group-focus-within:opacity-100 [@media(hover:hover)]:group-hover:opacity-100 ${tip ? "opacity-100" : "opacity-0"}`}
                  >
                    {AUDIENCE_SOURCE}
                  </span>
                </span>
              </dt>
              <dd className="mt-1">
                <ul className="list-disc space-y-1 pl-4 text-ink-muted marker:text-ink-muted/60">
                  {AUDIENCE[movie.id].map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </dd>
            </div>
          )}
        </dl>

        {/* 고민했던 후보: 칸을 펼치면 후보마다 제목·뺀 이유와 함께 포스터·소개가 바로 보인다(후보를 하나씩 다시 눌러 펼치지 않는다, 11/30 태오).
            더 끌리는 영화가 있으면 "이 영화로 볼게요"로 결과의 영화를 바꿀 수 있다. 볼 곳이 없는 후보는 바꾸기 버튼이 없다 */}
        <div className="mt-3 rounded-2xl border border-line">
          <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="flex min-h-12 w-full cursor-pointer items-center justify-between px-4 text-sm text-ink">
            다른 후보도 고민했어요
            <ChevronDown size={18} aria-hidden className={`text-ink-muted transition-transform duration-300 motion-reduce:transition-none ${open ? "rotate-180" : ""}`} />
          </button>
          {open && (
            <ul className={`flex flex-col px-4 pb-4 text-sm leading-relaxed ${onSwap ? "gap-5" : "gap-3"}`}>
              {considered.map((c) => {
                const note = c.id === firstPickId ? CONSIDERED.first : c.skipReason;
                if (!onSwap) {
                  return (
                    <li key={c.id}>
                      <span className="font-medium">〈{c.titleKo}〉</span> <span className="text-ink-muted">{note}</span>
                    </li>
                  );
                }
                // 볼 수 있는 곳이 없는 후보는 바꿀 수 없다(바꿔도 보러 갈 곳이 없다). 버튼 자리에 그 이유를 적어서 고장처럼 보이지 않게 한다.
                // 뺀 이유가 이미 그 얘기면 다시 적지 않는다
                const canSwap = c.otts.length > 0;
                const where = canSwap && myOtts.length && !c.otts.some((id) => myOtts.includes(id)) ? CONSIDERED.notMine : null;
                return (
                  <li key={c.id}>
                    <p>
                      <span className="font-medium">〈{c.titleKo}〉</span> <span className="text-ink-muted">{note}</span>
                    </p>
                    <div className="mt-2 flex gap-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={c.cover} alt="" width={64} height={96} draggable={false} className="h-24 w-16 shrink-0 rounded-lg object-cover" />
                        <div className="flex min-w-0 flex-1 flex-col">
                          <p className="text-xs text-ink-muted">
                            {c.year} · {c.runtime}분 · {c.genre}
                          </p>
                          <p className="mt-1 text-[13px] leading-5">{c.lines.join(" ")}</p>
                          {where && <p className="mt-1 text-xs text-ink-muted">{where}</p>}
                          {!canSwap && !note.includes("볼 수 있는 곳") && <p className="mt-1 text-xs text-ink-muted">{CONSIDERED.nowhere}</p>}
                          {canSwap && (
                          <button type="button" onClick={() => onSwap(c.id)} className="press mt-2 inline-flex min-h-11 cursor-pointer items-center self-start rounded-full border border-white/15 px-4 text-[13px] font-medium text-ink hover:border-amber/50 hover:text-amber-soft">
                            {CONSIDERED.swap}
                          </button>
                          )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* 반응(배포 사이트와 같은 문구·순서). 만족·제외는 한 번만 고를 수 있고, 고르면 질문 자리에 "알려 주셔서 고마워요"가 뜬다.
            GA: 추천 만족해요 → feedback_like, 이 영화 제외하기 → feedback_dislike, 다른 영화 추천 → retry_click, 서비스 의견 남기기 → opinion_click */}
        <div className="mt-8 flex flex-col items-center">
          <p id="react-q" role={feedback ? "status" : undefined} className={`text-sm ${feedback ? "text-amber-soft" : "text-ink-muted"}`}>
            {feedback ? "알려 주셔서 고마워요" : "이번 영화 추천은 어떠셨나요?"}
          </p>
          <div role="group" aria-labelledby="react-q" className="mt-3 grid w-full grid-cols-3 gap-2">
            <button type="button" disabled={!!feedback} onClick={() => setFeedback("like")} className={react(feedback === "like" ? "on" : feedback ? "off" : "idle")}>
              <ThumbsUp size={20} aria-hidden />
              추천 만족해요
            </button>
            <button type="button" disabled={!!feedback} onClick={() => setFeedback("dislike")} className={react(feedback === "dislike" ? "on" : feedback ? "off" : "idle")}>
              <Ban size={20} aria-hidden />
              이 영화 제외하기
            </button>
            <button type="button" onClick={onRetry} className={react("idle")}>
              <RefreshCw size={20} aria-hidden />
              다른 영화 추천
            </button>
          </div>
          {/* 의견 보내기: 모바일은 시트가 뜨고, 넓은 웹 화면은 바로 아래에 폼이 펼쳐진다. 열 때 opinion_click 이벤트를 보낸다(배포 사이트 GA 이름) */}
          {/* 웹에서 폼이 펼쳐지면 이 글자 버튼은 접혀 사라진다(같은 자리에 폼이 온다). 접혀 있는 동안에는 눌리지도, 포커스가 가지도 않는다 */}
          <div data-open={!formOpen} inert={formOpen} className={`mt-4 ${wide ? "fb-inline grid" : ""}`}>
            <div className="min-h-0 overflow-hidden">
              <button
                ref={formTrigger}
                type="button"
                onClick={onFeedbackClick}
                className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full px-4 text-sm text-ink-muted transition-colors duration-200 hover:text-ink"
              >
                <MessageCircle size={16} aria-hidden />
                서비스 의견 남기기
                <ChevronRight size={16} aria-hidden />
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
                <section ref={formSection} tabIndex={-1} aria-label="서비스 의견 남기기" className="rounded-2xl border border-line bg-surface text-left outline-none">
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
