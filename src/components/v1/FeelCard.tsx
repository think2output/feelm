import type { Candidate } from "@/data/v1";

type Props = {
  movie: Candidate;
  /** 결과 화면에서 소개 두 줄 대신 보여 주는 근거 줄(평점·상영시간·장르). 없으면 소개 두 줄이 나온다 */
  meta?: React.ReactNode;
  /** 카드 위쪽 모서리에 올리는 표시(랭킹의 순위와 평점). 왼쪽·오른쪽 두 개를 넘기면 양 끝에 놓인다 */
  top?: React.ReactNode;
  className?: string;
};

// 시안 C의 추천카드를 기준 크기(240×336)로 쓴 것: 포스터가 카드 전체를 덮고, 아래쪽이 영화마다 다른 바탕색으로 번지며 글이 올라간다.
// 카드 안에는 버튼을 넣지 않는다. 보러 가기는 카드 아래의 OTT 줄이 맡는다.
export default function FeelCard({ movie, meta, top, className = "" }: Props) {
  const t = movie.tint;
  return (
    <article className={`relative h-[336px] w-[240px] shrink-0 overflow-hidden rounded-2xl bg-surface ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={movie.cover} alt={`${movie.titleKo} 포스터`} draggable={false} className="absolute inset-0 size-full object-cover" />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ backgroundImage: `linear-gradient(180deg, rgb(${t} / 0) 0%, rgb(${t} / 0) 42%, rgb(${t} / 0.86) 66%, rgb(${t} / 0.99) 84%, rgb(${t}) 100%)` }}
      />
      {top && (
        <>
          {/* 위쪽 표시가 밝은 포스터 위에서도 읽히도록 옅은 그늘을 깐다 */}
          <div aria-hidden className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/55 to-transparent" />
          <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">{top}</div>
        </>
      )}
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-3">
        <h3 className="truncate font-serif text-base font-semibold leading-6">{movie.titleKo}</h3>
        {meta ?? (
          <p className="text-xs leading-[19.5px] text-ink">
            {movie.lines[0]}
            <br />
            {movie.lines[1]}
          </p>
        )}
      </div>
    </article>
  );
}
