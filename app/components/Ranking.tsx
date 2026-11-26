"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import type { OttId } from "@/types/api";
import { copy } from "@/content/copy";
import FeelCard from "./FeelCard";
import { RANKED, dummyProviders } from "./navDummy";
import WatchRow from "./WatchRow";

const CARD_W = 240;
const STEP = CARD_W + 12; // 카드 한 칸의 간격
const SHRINK = 0.24; // 가운데에서 한 칸 멀어질 때마다 줄어드는 비율

// 랭킹 탭 (v1 시안): 평점 순으로 줄 세운 영화를 옆으로 밀어서 본다. 가운데로 온 카드가 커지고 또렷해지며, 그 영화를 볼 수 있는 곳이 아래에 뜬다.
// 카드는 추천 결과와 같은 추천 카드이고, 왼쪽 위에 순위·오른쪽 위에 평점을 올린다.
// ⚠️ 영화·평점·볼 수 있는 곳은 모두 더미 데이터다 (navDummy.ts). 보러 가기를 눌러도 GA ott_click은 보내지 않는다(추천 결과의 결정률과 섞이지 않게).
export default function Ranking({ myOtt }: { myOtt: OttId[] }) {
  const rail = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  // 화살표·키보드를 빠르게 여러 번 눌러도 한 칸씩 정확히 가도록, 지금 향하고 있는 카드 번호를 따로 기억한다
  // (active는 화면이 움직이는 동안 중간 값을 지나간다)
  const aim = useRef(0);
  const auto = useRef(false); // 버튼으로 움직이는 중인지
  const autoTimer = useRef<number | undefined>(undefined);

  // 가운데에서 먼 카드일수록 작고 흐리게. 스크롤 위치로 직접 계산해 손가락을 따라 바로 바뀐다.
  const paint = useCallback(() => {
    const el = rail.current;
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
    // 손가락·마우스로 직접 민 경우에만 향하는 번호를 따라간다 (버튼으로 움직이는 중에는 건드리지 않는다)
    if (!auto.current) aim.current = nearest;
  }, []);

  // 마우스로 쓰는 기기(PC)는 손가락으로 밀 수 없어서, 세 가지 길을 더 둔다: 양옆 화살표, 마우스로 끌기, 키보드 화살표
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const dragged = useRef(false); // 방금 끌었으면 손을 뗄 때 나는 클릭(카드 고르기)을 한 번 무시한다

  const nearest = () => {
    const el = rail.current;
    if (!el) return 0;
    const center = el.scrollLeft + el.clientWidth / 2;
    let best = Infinity;
    let at = 0;
    Array.from(el.children).forEach((slot, i) => {
      const node = slot as HTMLElement;
      const d = Math.abs(node.offsetLeft + node.offsetWidth / 2 - center);
      if (d < best) {
        best = d;
        at = i;
      }
    });
    return at;
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0 || !rail.current) return; // 손가락은 브라우저의 밀기가 그대로 맡는다
    drag.current = { x: e.clientX, left: rail.current.scrollLeft, moved: false };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const el = rail.current;
    if (!d || !el) return;
    const dx = e.clientX - d.x;
    if (!d.moved) {
      if (Math.abs(dx) < 5) return; // 살짝 흔들린 것은 클릭으로 본다
      d.moved = true;
      el.setPointerCapture(e.pointerId); // 카드 밖으로 나가도 계속 따라오게
      el.style.scrollSnapType = "none"; // 끄는 동안에는 제자리로 당기는 힘을 끈다
      el.style.cursor = "grabbing";
    }
    el.scrollLeft = d.left - dx;
  };

  const endDrag = () => {
    const d = drag.current;
    const el = rail.current;
    drag.current = null;
    if (!d?.moved || !el) return;
    dragged.current = true;
    window.setTimeout(() => (dragged.current = false), 0);
    el.style.cursor = "";
    const target = nearest();
    go(target); // 가장 가까운 카드로 부드럽게 맞춘 뒤
    window.setTimeout(() => {
      if (rail.current) rail.current.style.scrollSnapType = ""; // 당기는 힘을 되돌린다
    }, 400);
  };

  const step = (by: number) => go(Math.min(RANKED.length - 1, Math.max(0, aim.current + by)));

  const go = useCallback((i: number) => {
    const el = rail.current;
    const slot = el?.children[i] as HTMLElement | undefined;
    aim.current = i;
    auto.current = true;
    window.clearTimeout(autoTimer.current);
    autoTimer.current = window.setTimeout(() => (auto.current = false), 600);
    if (el && slot) el.scrollTo({ left: slot.offsetLeft + slot.offsetWidth / 2 - el.clientWidth / 2, behavior: "smooth" });
  }, []);

  // 처음 그려진 뒤 한 번 크기를 맞춘다
  useEffect(() => {
    const id = requestAnimationFrame(paint);
    return () => cancelAnimationFrame(id);
  }, [paint]);

  const movie = RANKED[active];

  return (
    <div className="flex flex-1 flex-col pb-4">
      <div className="px-6 pt-2">
        <p className="text-xs font-medium text-amber-soft">{copy.ranking.label}</p>
        <h1 className="mt-1.5 font-serif text-2xl font-semibold leading-8">{copy.ranking.title}</h1>
        <p className="mt-2 text-sm leading-5 text-ink-muted">{copy.ranking.guide}</p>
      </div>

      <div className="relative mt-3 shrink-0">
        <span aria-hidden className="absolute left-1/2 top-1/2 size-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ember/20 blur-[80px]" />
        <div
          ref={rail}
          onScroll={paint}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onKeyDown={(e) => {
            if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
            e.preventDefault(); // 브라우저가 화살표 키로 직접 조금씩 미는 동작을 막는다 (우리가 넘기는 움직임과 부딪혀 한 칸을 건너뛴다)
            step(e.key === "ArrowRight" ? 1 : -1);
          }}
          role="group"
          aria-label={copy.ranking.railLabel(RANKED.length)}
          className="no-scrollbar relative flex snap-x snap-mandatory gap-3 overflow-x-auto overflow-y-clip px-[calc(50%-120px)] py-3 [@media(hover:hover)_and_(pointer:fine)]:cursor-grab"
        >
          {RANKED.map((m, i) => (
            <div key={m.id} className="shrink-0 snap-center">
              <div className="origin-center will-change-transform">
                <button type="button" draggable={false} onClick={() => !dragged.current && go(i)} aria-label={copy.ranking.cardLabel(i + 1, m.title, m.rating)} aria-current={i === active ? "true" : undefined} className="block cursor-pointer rounded-2xl text-left">
                  <FeelCard
                    title={m.title}
                    image={m.image}
                    tint={m.tint}
                    className={`shadow-[0_18px_40px_rgb(0_0_0/0.45)] transition-shadow duration-500 motion-reduce:transition-none ${i === active ? "home-chosen" : ""}`}
                    top={
                      <>
                        <span className="grid size-9 place-items-center rounded-full bg-black/55 font-serif text-base font-semibold leading-none text-white ring-1 ring-white/25 backdrop-blur-md">{i + 1}</span>
                        <span className="flex items-center gap-1 text-xl font-semibold leading-none text-white [text-shadow:0_1px_6px_rgb(0_0_0/0.6)]">
                          {m.rating}
                          <Star size={14} aria-hidden className="text-amber" fill="currentColor" />
                        </span>
                      </>
                    }
                    meta={
                      <p className="text-xs leading-5 text-white/85">
                        {m.year} · {m.runtime}
                        {copy.result.runtimeUnit} · {m.genre}
                      </p>
                    }
                  />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* 마우스로 쓰는 기기에서만 보이는 좌우 화살표. 처음과 끝에서는 흐려진다 */}
        {[-1, 1].map((by) => {
          const off = by < 0 ? active === 0 : active === RANKED.length - 1;
          const Icon = by < 0 ? ChevronLeft : ChevronRight;
          return (
            <button
              key={by}
              type="button"
              disabled={off}
              onClick={() => step(by)}
              aria-label={by < 0 ? copy.ranking.prev : copy.ranking.next}
              className={`home-press absolute top-1/2 hidden size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/15 bg-bg/80 text-ink backdrop-blur-md hover:border-amber/50 hover:text-amber-soft disabled:cursor-default disabled:opacity-30 disabled:hover:border-white/15 disabled:hover:text-ink [@media(hover:hover)_and_(pointer:fine)]:grid ${
                by < 0 ? "left-3 lg:left-[calc(50%-300px)]" : "right-3 lg:right-[calc(50%-300px)]"
              }`}
            >
              <Icon size={20} aria-hidden />
            </button>
          );
        })}
      </div>

      <div className="flex justify-center">
        {RANKED.map((m, i) => (
          <button key={m.id} type="button" aria-label={copy.ranking.dotLabel(i + 1)} aria-current={i === active ? "true" : undefined} onClick={() => go(i)} className="grid h-6 w-7 cursor-pointer place-items-center">
            <span className={`h-1.5 rounded-full transition-all duration-300 motion-reduce:transition-none ${i === active ? "w-4 bg-amber" : "w-1.5 bg-white/30"}`} />
          </button>
        ))}
      </div>

      {/* 가운데로 온 영화를 볼 수 있는 곳. 영화가 바뀌면 줄도 처음부터 다시 그린다 */}
      <div className="mt-3 lg:mx-auto lg:w-full lg:max-w-[560px]">
        <WatchRow key={movie.id} providers={dummyProviders(movie.otts, myOtt)} title={movie.title} onGo={() => {}} />
      </div>

      <p className="mt-4 px-6 text-center text-[11px] leading-relaxed text-ink-muted">{copy.nav.sampleNote}</p>
    </div>
  );
}
