"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Star } from "lucide-react";
import { CANDIDATES } from "@/data/v1";
import FeelCard from "./FeelCard";
import WatchRow from "./WatchRow";

const CARD_W = 240;
const STEP = CARD_W + 12; // 카드 한 칸의 간격
const SHRINK = 0.24; // 가운데에서 한 칸 멀어질 때마다 줄어드는 비율

// 평점이 높은 순서. 평점이 없는 영화(평가 100명 미만)는 순위에 넣지 않는다.
const ranked = CANDIDATES.filter((c) => c.rating)
  .sort((a, b) => Number(b.rating!.score) - Number(a.rating!.score))
  .slice(0, 5);

// 랭킹 탭: 평점 순으로 줄 세운 영화를 옆으로 밀어서 본다. 가운데로 온 카드가 커지고 또렷해지며, 그 영화를 볼 수 있는 곳이 아래에 뜬다.
// 카드는 추천 결과와 같은 추천카드이고, 왼쪽 위에 순위·오른쪽 위에 평점을 올린다.
export default function Ranking({ wide = false }: { wide?: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // 가운데에서 먼 카드일수록 작고 흐리게. 스크롤 위치로 직접 계산해 손가락을 따라 바로 바뀐다.
  const paint = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    let nearest = 0;
    let best = Infinity;
    Array.from(el.children).forEach((slot, i) => {
      const node = slot as HTMLElement;
      const d = (node.offsetLeft + node.offsetWidth / 2 - center) / STEP;
      const abs = Math.abs(d);
      const scale = Math.max(0.6, 1 - SHRINK * abs);
      // 작아진 만큼 가운데 쪽으로 당겨 붙여, 화면 양옆에 옆 카드가 걸쳐 보이게 한다
      const pull = (-Math.sign(d) * Math.min(abs, 2) * (CARD_W * SHRINK)) / 2;
      const inner = node.firstElementChild as HTMLElement;
      inner.style.transform = `translateX(${pull}px) scale(${scale})`;
      inner.style.opacity = String(Math.max(0.35, 1 - 0.5 * abs));
      if (abs < best) {
        best = abs;
        nearest = i;
      }
    });
    setActive(nearest);
  }, []);

  const go = (i: number) => {
    const el = track.current;
    const slot = el?.children[i] as HTMLElement | undefined;
    if (el && slot) el.scrollTo({ left: slot.offsetLeft + slot.offsetWidth / 2 - el.clientWidth / 2, behavior: "smooth" });
  };

  useEffect(() => {
    paint();
  }, [paint]);

  const movie = ranked[active];

  return (
    <div className="flex flex-1 flex-col pb-4">
      <div className="px-6 pt-2">
        <p className="text-xs font-medium text-amber-soft">랭킹</p>
        <h1 className="mt-1.5 font-serif text-2xl font-semibold leading-8">평점이 높은 순서예요</h1>
        <p className="mt-2 text-sm leading-5 text-ink-muted">TMDB 평점으로 순위를 매겼어요. 옆으로 밀어서 살펴보세요.</p>
      </div>

      <div className="relative mt-3 shrink-0">
        <span aria-hidden className="absolute left-1/2 top-1/2 size-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ember/20 blur-[80px]" />
        <div
          ref={track}
          onScroll={paint}
          role="group"
          aria-label={`평점 순위 ${ranked.length}편. 옆으로 밀어 보세요`}
          className="no-scrollbar relative flex snap-x snap-mandatory gap-3 overflow-x-auto overflow-y-clip px-[calc(50%-120px)] py-3"
        >
          {ranked.map((m, i) => (
            <div key={m.id} className="shrink-0 snap-center">
              <div className="origin-center will-change-transform">
                <button type="button" onClick={() => go(i)} aria-label={`${i + 1}위 ${m.titleKo}, 평점 ${m.rating!.score}`} aria-current={i === active ? "true" : undefined} className="block cursor-pointer rounded-2xl text-left">
                  <FeelCard
                    movie={m}
                    className={`shadow-[0_18px_40px_rgb(0_0_0/0.45)] transition-shadow duration-500 motion-reduce:transition-none ${i === active ? "v1-chosen" : ""}`}
                    top={
                      <>
                        <span className="grid size-9 place-items-center rounded-full bg-black/55 font-serif text-base font-semibold leading-none text-white ring-1 ring-white/25 backdrop-blur-md">{i + 1}</span>
                        <span className="flex items-center gap-1 text-xl font-semibold leading-none text-white [text-shadow:0_1px_6px_rgb(0_0_0/0.6)]">
                          {m.rating!.score}
                          <Star size={14} aria-hidden className="text-amber" fill="currentColor" />
                        </span>
                      </>
                    }
                    meta={
                      <p className="text-xs leading-5 text-white/85">
                        {m.year} · {m.runtime}분 · {m.genre}
                      </p>
                    }
                  />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center">
        {ranked.map((m, i) => (
          <button key={m.id} type="button" aria-label={`${i + 1}위 보기`} aria-current={i === active ? "true" : undefined} onClick={() => go(i)} className="grid h-6 w-7 cursor-pointer place-items-center">
            <span className={`h-1.5 rounded-full transition-all duration-300 motion-reduce:transition-none ${i === active ? "w-4 bg-amber" : "w-1.5 bg-white/30"}`} />
          </button>
        ))}
      </div>

      {/* 가운데로 온 영화를 볼 수 있는 곳. 영화가 바뀌면 줄도 처음부터 다시 그린다 */}
      <div className="mt-3">
        <WatchRow key={movie.id} otts={movie.otts} title={movie.titleKo} wide={wide} />
      </div>
    </div>
  );
}
