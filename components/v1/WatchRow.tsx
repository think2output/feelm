"use client";

import { useRef, useState } from "react";
import { ExternalLink } from "lucide-react";
import { OTTS, type OttId } from "@/data/v1";

// 볼 수 있는 곳: OTT마다 "보러 가기" 버튼이 하나씩 있고, 옆으로 밀어서 고른다.
// 밀 수 있다는 단서 넷 — 개수 표기("3곳"), 오른쪽에 걸쳐 보이는 다음 버튼, 아래의 점, 처음 한 번의 살짝 움직임.
// 한 곳뿐이면 줄이 아니라 꽉 찬 버튼 하나다. 버튼을 누르면 그 OTT로 바로 넘어간다(시안에서는 넘어가지 않고 문구로만 알린다).
// wide(웹 배치)이면 1024px부터는 밀어서 고르지 않는다. 화면이 넓으니 볼 수 있는 곳을 한꺼번에 다 보여 주고, 점과 살짝 움직임도 뺀다.
// mine: 첫 화면에서 고른 내 OTT. 화면 읽기 프로그램에 "내 OTT"라고 함께 읽어 준다(배포 사이트와 같다)
export default function WatchRow({ otts, title, wide = false, mine = [] }: { otts: OttId[]; title: string; wide?: boolean; mine?: OttId[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [went, setWent] = useState<string | null>(null);
  const many = otts.length > 1;

  // 가장 왼쪽에 붙은 버튼을 지금 고른 것으로 본다
  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    let nearest = 0;
    let best = Infinity;
    Array.from(el.children).forEach((child, i) => {
      const d = Math.abs((child as HTMLElement).offsetLeft - el.scrollLeft - 16);
      if (d < best) {
        best = d;
        nearest = i;
      }
    });
    setActive(nearest);
  };

  const go = (i: number) => {
    const el = track.current;
    const child = el?.children[i] as HTMLElement | undefined;
    if (el && child) el.scrollTo({ left: child.offsetLeft - 16, behavior: "smooth" });
  };

  return (
    <section aria-label="지금 볼 수 있는 곳">
      <p className="px-4 text-xs text-ink-muted">
        지금 볼 수 있는 곳{many && <span className="text-ink"> · {otts.length}곳</span>}
      </p>

      <div
        ref={track}
        onScroll={onScroll}
        className={`no-scrollbar mt-2 flex snap-x snap-mandatory scroll-px-4 gap-2 overflow-x-auto px-4 ${
          wide ? "lg:grid lg:snap-none lg:grid-cols-[repeat(auto-fit,minmax(240px,1fr))] lg:overflow-visible" : ""
        }`}
      >
        {otts.map((id, i) => {
          const ott = OTTS[id];
          return (
            <a
              key={id}
              href="#"
              onClick={(e) => {
                e.preventDefault();
                // 걸쳐 보이는 버튼을 누르면 먼저 그 버튼으로 넘어온다. 미는 동작을 못 하는 사람도 고를 수 있다
                // 웹 배치에서는 모든 버튼이 다 보이니 바로 넘어간다
                const all = wide && window.matchMedia("(min-width: 1024px)").matches;
                if (i !== active && !all) return go(i);
                setWent(ott.name);
              }}
              className={`press flex min-h-14 shrink-0 snap-start cursor-pointer items-center gap-3 rounded-full bg-amber pl-2 pr-5 text-black transition-[background-color,opacity] duration-200 hover:bg-amber-soft ${
                many ? "v1-nudge w-[82%]" : "w-full"
              } ${i === active ? "" : "opacity-70"} ${wide ? "v1-nudge-off-lg lg:w-auto lg:opacity-100" : ""}`}
            >
              <span className="grid h-10 w-[76px] shrink-0 place-items-center rounded-full bg-white px-2.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={ott.logo} alt="" draggable={false} style={{ width: ott.logoW }} className="h-auto max-w-none shrink-0" />
              </span>
              <span className="min-w-0 flex-1 truncate text-sm font-semibold">{ott.name}에서 보러 가기</span>
              <ExternalLink size={16} aria-hidden className="shrink-0" />
              <span className="sr-only">
                ({title}, 새 창{mine.includes(id) ? ", 내 OTT" : ""})
              </span>
            </a>
          );
        })}
      </div>

      {many && (
        <div className={`mt-1 flex justify-center ${wide ? "lg:hidden" : ""}`}>
          {otts.map((id, i) => (
            <button key={id} type="button" aria-label={`${OTTS[id].name} 보기`} aria-current={i === active ? "true" : undefined} onClick={() => go(i)} className="grid h-6 w-8 cursor-pointer place-items-center">
              <span className={`h-1.5 rounded-full transition-all duration-300 motion-reduce:transition-none ${i === active ? "w-4 bg-amber" : "w-1.5 bg-white/30"}`} />
            </button>
          ))}
        </div>
      )}

      <p role="status" className={`min-h-4 px-4 text-center text-[11px] text-ink-muted ${many ? "mt-0.5" : "mt-2"} ${wide ? "lg:mt-2" : ""}`}>
        {went ? `${went}에서 열려요 (시안에서는 이동하지 않아요)` : "JustWatch 제공"}
      </p>
    </section>
  );
}
