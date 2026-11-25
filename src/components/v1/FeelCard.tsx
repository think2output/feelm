import type { Candidate } from "@/data/v1";

// 시안 C의 추천카드를 기준 크기(240×336)로 쓴 것: 포스터가 카드 전체를 덮고, 아래쪽이 영화마다 다른 바탕색으로 번지며 글이 올라간다.
// children 자리에는 결과 화면에서만 "보러 가기" 같은 행동을 넣는다. 지나가는 후보 카드에는 넣지 않는다(누를 수 없는 것을 버튼처럼 보이지 않게).
export default function FeelCard({ movie, children, className = "" }: { movie: Candidate; children?: React.ReactNode; className?: string }) {
  const t = movie.tint;
  return (
    <article className={`relative h-[336px] w-[240px] shrink-0 overflow-hidden rounded-2xl bg-surface ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={movie.cover} alt={`${movie.titleKo} 포스터`} draggable={false} className="absolute inset-0 size-full object-cover" />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ backgroundImage: `linear-gradient(180deg, rgb(${t} / 0) 0%, rgb(${t} / 0) 32%, rgb(${t} / 0.86) 55%, rgb(${t} / 0.99) 73%, rgb(${t}) 100%)` }}
      />
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-3">
        <h3 className="truncate font-serif text-base font-semibold leading-6">{movie.titleKo}</h3>
        <p className="text-xs leading-[19.5px] text-ink">
          {movie.lines[0]}
          <br />
          {movie.lines[1]}
        </p>
        {children}
      </div>
    </article>
  );
}
