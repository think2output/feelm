"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { copy } from "@/content/copy";
import type { Reject } from "@/types/api";
import FeelCard from "./FeelCard";

// 카드 다섯 장이 떠 있는 자리: 무대 가운데에서 떨어진 거리(px), 크기, 기울기. 크기와 기울기가 서로 달라 깊이감이 생긴다.
// 최종으로 고를 카드가 놓이는 자리는 영화마다 다르다(slotOrder). 예전에는 늘 오른쪽 아래여서 두세 번 보면 결과가 미리 보였다(11/27 태오 시안).
// 가운데 자리(가장 큰 카드)에는 고를 카드를 두지 않는다. 처음부터 결과가 보이기 때문이다.
// 회의(11/27): 모바일에서 카드가 작아 포스터가 잘 안 보여서 키웠다(폭 약 96~120px → 약 139~158px).
// 좌표는 아래 무대(390×448) 기준이고, 들여다보며 커지고(×1.16) 둥실거려도(±9px) 무대 밖으로 나가지 않게 잡았다.
const SLOTS = [
  { x: 100, y: -98, s: 0.58, r: 6 },
  { x: -98, y: 94, s: 0.6, r: 5 },
  { x: 0, y: -4, s: 0.66, r: 2 },
  { x: -102, y: -96, s: 0.6, r: -6 },
  { x: 100, y: 96, s: 0.62, r: -5 },
];
// 무대 크기. 화면이 이보다 좁거나 낮으면 무대 전체를 같은 비율로 줄여서 카드가 화면 밖으로 나가지 않게 한다.
// 실제 폰(Safari 주소창이 있으면 높이 약 660px)에서는 높이가 먼저 모자라서, 위아래 카드를 조금 겹쳐 무대를 낮게 잡았다.
const STAGE_W = 390;
const STAGE_H = 448;
const STAGE_GAP = 8; // 화면 양옆에 남기는 여백
const MAX_REJECTS = SLOTS.length - 1; // 빠지는 후보는 많아야 네 장

// 카드 순서(i)마다 놓일 자리 번호 (11/27 태오 시안). 빠지는 후보가 앞에 오고, 마지막이 최종으로 고를 카드다.
// 고를 영화의 ID로 정해서 추천마다 자리가 달라진다. 무작위로 섞지 않아서 새로 고침한 뒤 같은 흐름을 밟으면 같은 자리가 나온다(시연·캡처·테스트가 흔들리지 않게).
// 짚는 순서는 그대로라 "마지막까지 남은 카드가 추천"은 유지된다
const CORNERS = [0, 1, 3, 4]; // 가운데(2번) 자리를 뺀 네 귀퉁이
const hashId = (id: number) => {
  const text = String(id);
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619) >>> 0;
  return h;
};
// 바로 앞 고르는 과정에서 추천 카드가 놓였던 귀퉁이. "다른 영화 추천"으로 다시 고를 때 같은 자리가 연달아 나오지 않게 이 자리는 피한다
// (귀퉁이가 넷뿐이라 그냥 두면 네 번에 한 번은 연달아 같은 자리가 된다).
// 어느 추천의 자리였는지도 같이 기억한다. 개발 서버는 처음 그릴 때 이 계산을 두 번 부르는데, 같은 추천이면 정해 둔 자리를 그대로 돌려준다.
// 이게 없으면 두 번째 호출이 "앞 자리 피하기"에 걸려 매번 같은 자리로 밀려난다 (11/30 로컬에서 늘 같은 자리로 나오던 원인)
const lastPick = { recommendationId: "", slot: -1 };

function slotOrder(movieId: number, rejectCount: number, recommendationId: string): number[] {
  let h = hashId(movieId);
  let pickSlot = CORNERS[h % CORNERS.length];
  if (recommendationId === lastPick.recommendationId) pickSlot = lastPick.slot;
  else if (pickSlot === lastPick.slot) pickSlot = CORNERS[(CORNERS.indexOf(pickSlot) + 1 + (h % 3)) % CORNERS.length];
  lastPick.recommendationId = recommendationId;
  lastPick.slot = pickSlot;
  const rest = SLOTS.map((_, s) => s).filter((s) => s !== pickSlot);
  // 나머지 자리도 같은 값으로 섞는다(작은 난수 생성기)
  for (let i = rest.length - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0;
    const j = h % (i + 1);
    [rest[i], rest[j]] = [rest[j], rest[i]];
  }
  return [...rest.slice(0, rejectCount), pickSlot];
}

/**
 * 연출에 실제로 나오는 후보. 추천받은 영화는 서버가 미리 빼 주지만, 같은 영화가 두 장 떠 있지 않게 한 번 더 거른다.
 * 결과 화면의 "다른 후보도 고민했어요"도 이 목록을 그대로 쓴다. 연출에서 지나간 후보를 결과에서 다시 볼 수 있어야 해서다.
 */
export function shownRejects(rejects: Reject[], movieId: number): Reject[] {
  return rejects.filter((r) => r.id !== movieId).slice(0, MAX_REJECTS);
}

// 전체 빠르기 (v1 시안 값). 1이 처음 만든 박자이고, 0.5면 모든 것이 절반 속도로 흐른다.
// 장면의 길이만이 아니라 전환·떠오름·둥실거림·고리까지 같은 비율로 늘려서, 빨라지고 느려지는 곡선의 모양이 그대로 유지된다.
const SPEED = 0.5;
const ms = (base: number) => Math.round(base / SPEED);

const ENTER_MS = ms(1300); // 다섯 장이 떠오르고 나서 첫 장을 들여다보기까지
// 카드는 아래 게이지가 다 줄어드는 순간 빠진다(전에는 들여다본 지 0.76초 만에 빠져서 이유를 읽기 전에 사라졌다).
// 빠지기 시작하고 이만큼 뒤에 다음 카드를 들여다본다. 앞 카드가 반쯤 옅어진 뒤라 두 움직임이 겹쳐 보이지 않는다.
const NEXT_GAP_MS = ms(180);
// 중-7(QA 11/27 "탈락 이유가 너무 빨리 지나가서 못 읽어요"):
// 전에는 한 장에 1.4초로 모두 같았다. 이제 뺀 이유의 길이에 맞춰 읽을 시간을 준다.
// 한글을 소리 내지 않고 읽는 속도를 1초에 15자 안팎으로 보고(1자 ≈ 70ms), 눈이 문장을 찾는 시간 1.2초를 더한다.
// 너무 짧은 문장도 2.6초는 두고, 긴 문장도 4.2초를 넘기지 않는다(연출 전체가 너무 길어지지 않게).
const READ_BASE_MS = 1200;
const READ_PER_CHAR_MS = 70;
const READ_MIN_MS = 2600;
const READ_MAX_MS = 4200;
const readMs = (text: string) => Math.min(READ_MAX_MS, Math.max(READ_MIN_MS, READ_BASE_MS + text.length * READ_PER_CHAR_MS));
const MOVE_MS = ms(750); // 남은 한 장이 가운데로 오는 시간
const SETTLE_MS = ms(1000); // "한 편 골랐어요"를 읽을 시간
const SHIFT_MS = ms(420); // 카드가 커지거나 빠질 때의 전환
const RISE_MS = ms(1000); // 카드 한 장이 서서히 나타나는 시간
const RISE_GAP_MS = ms(120); // 카드 사이의 떠오름 간격
// 나타날 때는 처음에 확 밝아지지 않도록 완만한 곡선을 쓴다 (ease-out-expo는 앞 20% 구간에서 이미 대부분 나타난다)
const RISE_EASE = "cubic-bezier(0.33, 0, 0.4, 1)";
// v1 시안의 가속도. 나타나거나 커질 때는 확 들어와서 아주 천천히 멈추고(잔향), 빠질 때는 천천히 출발해 빠르게 나간다
const EASE_LINGER = "cubic-bezier(0.1, 1, 0.1, 1)";
const EASE_EXIT = "cubic-bezier(0.8, 0, 0.8, 0)";
// 빠지는 카드가 흐려지는 곡선: 처음부터 바로 옅어지기 시작한다.
// 움직임과 같은 나감 곡선을 쓰면 0.8초 가까이 선명하다가 끝에서 툭 사라진다.
const FADE_EASE = "cubic-bezier(0.2, 0.6, 0.35, 1)";
const FADE_MS = Math.round(SHIFT_MS * 0.85); // 바깥으로 빨리 밀려나는 끝부분 전에 이미 거의 사라져 있게
const REASON_MS = ms(350); // 뺀 이유가 떠오르는 시간
const TONE_MS = ms(500); // 문구 색·그림자가 바뀌는 시간
const BURST_MS = ms(1000); // 확정 고리가 퍼지는 시간
const REDUCED_MS = 1400; // 움직임 줄이기 설정에서는 떠다니는 장면을 건너뛰고 고른 한 장만 잠깐 보여 준다

type Props = {
  /** 이번 추천의 ID. 추천마다 최종 카드 자리를 한 번만 정하는 데 쓴다 */
  recommendationId: string;
  /** 최종으로 고른 한 편 (서버 응답) */
  movieId: number;
  title: string;
  posterPath: string;
  /** 빠지는 후보 0~4편 (서버 응답의 rejects). 0편이면 연출 없이 바로 결과로 넘어간다 */
  rejects: Reject[];
  onDone: () => void;
};

const cardShadow = "shadow-[0_18px_40px_rgb(0_0_0/0.45)] transition-shadow motion-reduce:transition-none";

// 고르는 과정 연출 (v1 시안): 후보 다섯 장이 한꺼번에 떠올라 둥실거리고, 한 장씩 들여다본 뒤 빠진다.
// 남은 한 장이 가운데로 와서 커지며 확정된다. 뺀 이유를 읽을 시간을 주면서 후보 넉 장 기준 약 11.7초에서 약 18~25초로 늘었다.
// 그래서 아래에 건너뛰기를 두어, 기다리기 싫은 사람은 언제든 결과로 넘어갈 수 있다.
// 빠지는 후보는 서버가 추천 응답(rejects)에 담아 준 영화다. 넉 장보다 적으면 그만큼 짧게 끝나고, 한 장도 없으면 연출을 건너뛴다.
export default function Picking({ recommendationId, movieId, title, posterPath, rejects, onDone }: Props) {
  const [focus, setFocus] = useState(-1); // 지금 들여다보는 카드
  const [out, setOut] = useState(0); // 빠진 카드 수 (앞에서부터)
  const [stage, setStage] = useState<"floating" | "moving" | "chosen">("floating");

  const list = useMemo(() => shownRejects(rejects, movieId), [rejects, movieId]);
  const count = list.length;
  const total = count + 1;
  // 처음 그릴 때 한 번만 정한다(연출 중에 카드가 자리를 옮기지 않게). 추천마다 key가 달라 새로 그려지므로 그때 다시 정해진다
  const [slots] = useState(() => slotOrder(movieId, count, recommendationId));

  // 무대가 들어갈 자리를 재서 줄일 비율을 정한다(넓으면 1, 360px 폰이면 약 0.88)
  const boxRef = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState(1);
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const measure = () => {
      const { width, height } = box.getBoundingClientRect();
      if (width > 0 && height > 0) setFit(Math.min(1, (width - STAGE_GAP * 2) / STAGE_W, height / STAGE_H));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(box);
    return () => ro.disconnect();
  }, [count]);

  useEffect(() => {
    const timers: number[] = [];
    const at = (t: number, fn: () => void) => timers.push(window.setTimeout(fn, t));
    const stop = () => timers.forEach((t) => window.clearTimeout(t));

    // 보여 줄 후보가 없으면 연출 없이 바로 결과로 넘어간다
    if (count === 0) {
      at(0, onDone);
      return stop;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      at(0, () => {
        setOut(count);
        setStage("chosen");
      });
      at(REDUCED_MS, onDone);
      return stop;
    }

    let t = ENTER_MS;
    for (let i = 0; i < count; i++) {
      const start = t;
      const read = readMs(list[i].reason); // 게이지 길이와 같은 값
      at(start, () => setFocus(i));
      at(start + read, () => setOut(i + 1)); // 게이지가 끝나면 빠진다
      t += read + NEXT_GAP_MS;
    }
    const end = t; // 마지막 카드도 같은 박자로: 빠지기 시작하고 NEXT_GAP_MS 뒤에 남은 한 장이 움직인다
    at(end, () => {
      setFocus(-1);
      setStage("moving");
    });
    at(end + MOVE_MS, () => setStage("chosen"));
    at(end + MOVE_MS + SETTLE_MS, onDone);
    return stop;
  }, [onDone, count, list]);

  const reason = focus >= 0 ? list[focus] : undefined;

  if (count === 0) return <div className="flex-1" />;

  return (
    <div className="flex flex-1 flex-col items-center px-4 pb-2">
      {/* 스크린리더에는 카드마다 읽지 않고 진행 문구만 알린다 */}
      <p
        role="status"
        className={`mt-3 text-center font-serif text-lg leading-7 transition-colors motion-reduce:transition-none ${stage === "chosen" ? "text-amber-soft" : ""}`}
        style={{ transitionDuration: `${TONE_MS}ms` }}
      >
        {stage === "chosen" ? copy.picking.chosen : copy.picking.comparing(total)}
      </p>

      {/* 남은 높이를 무대 자리로 쓴다(넓은 화면에서는 무대 크기까지만). 양옆 여백(px-4)까지 써서 카드가 조금이라도 더 크게 보이게 한다.
          무대는 자리 좌표가 390×448 기준이라 크기를 고정하고, 자리보다 크면 통째로 줄인다(fit) */}
      <div ref={boxRef} aria-hidden className="relative -mx-4 mt-2 max-h-[448px] min-h-[300px] w-[calc(100%+2rem)] flex-1">
        <div className="absolute left-1/2 top-1/2" style={{ width: STAGE_W, height: STAGE_H, transform: `translate(-50%, -50%) scale(${fit})` }}>
        {slots.map((slotIndex, i) => {
          const slot = SLOTS[slotIndex];
          const isPick = i === count; // 마지막 카드가 최종으로 고를 카드
          const reject = isPick ? undefined : list[i];
          const gone = i < out;
          const focused = i === focus && !gone;
          // 방금 빠지기 시작한 카드. 다 사라질 때까지 앞에 둔다.
          // 겹치는 순서(z-index)는 애니메이션이 안 돼서, 바로 뒤로 보내면 가려 있던 옆 카드가 한 프레임에 툭 튀어나온다.
          // 앞에 둔 채로 옅어지면 옆 카드가 서서히 드러난다. 새로 들여다보는 카드만 그 위로 온다
          const leaving = i === out - 1;
          const centered = isPick && stage !== "floating";

          // 빠지는 카드는 떠 있던 방향으로 조금 더 밀려나며 작아지고 흐려진다
          const x = centered ? 0 : gone ? slot.x * 1.25 : slot.x;
          const y = centered ? 0 : gone ? slot.y * 1.25 + 18 : slot.y;
          const scale = centered ? 1 : gone ? slot.s * 0.72 : focused ? slot.s * 1.16 : slot.s;
          const rotate = centered || focused ? 0 : slot.r;

          return (
            <div
              key={i}
              // 테스트가 최종 카드의 자리 번호를 읽는 표시 (tests/core.spec.ts)
              data-pick-slot={isPick ? slotIndex : undefined}
              className="absolute left-1/2 top-1/2 transition-[transform,opacity,filter] motion-reduce:transition-none"
              style={{
                transform: `translate(-50%, -50%) translate(${x}px, ${y}px) rotate(${rotate}deg) scale(${scale})`,
                opacity: gone ? 0 : 1,
                filter: gone ? "blur(6px)" : "none",
                zIndex: centered ? 4 : focused ? 3 : leaving ? 2 : 1,
                // 순서: transform, opacity, filter
                transitionDuration: centered ? `${MOVE_MS}ms` : gone ? `${SHIFT_MS}ms, ${FADE_MS}ms, ${FADE_MS}ms` : `${SHIFT_MS}ms`,
                // 빠지는 카드: 움직임은 나감 곡선, 옅어짐·흐림은 처음부터 부드럽게. 커지거나 가운데로 오는 카드는 잔향 곡선
                transitionTimingFunction: gone ? `${EASE_EXIT}, ${FADE_EASE}, ${FADE_EASE}` : EASE_LINGER,
              }}
            >
              {/* 차례로 떠오른 뒤 카드마다 다른 박자로 둥실거린다. 확정되면 제자리에 멈춘다 */}
              <div className="home-rise" style={{ animationDuration: `${RISE_MS}ms`, animationDelay: `${i * RISE_GAP_MS}ms`, animationTimingFunction: RISE_EASE }}>
                <div
                  className={centered ? "" : "home-bob"}
                  style={{ "--bob-dur": `${ms(3600 + (i % 3) * 700)}ms`, "--bob-delay": `${-ms(i * 800)}ms`, "--bob-range": "9px" } as CSSProperties}
                >
                  <div className="relative">
                    {stage === "chosen" && isPick && (
                      <>
                        <span className="home-burst absolute inset-0 rounded-2xl border-2 border-amber" style={{ animationDuration: `${BURST_MS}ms` }} />
                        <span className="home-burst absolute inset-0 rounded-2xl border border-amber-soft" style={{ animationDuration: `${BURST_MS}ms`, animationDelay: `${ms(220)}ms` }} />
                      </>
                    )}
                    {reject ? (
                      <FeelCard title={reject.title} posterPath={reject.poster_path} className={`${cardShadow} ${focused ? "ring-2 ring-amber/70" : ""}`} />
                    ) : (
                      <FeelCard title={title} posterPath={posterPath} className={`${cardShadow} ${stage === "chosen" ? "home-chosen [view-transition-name:home-pick]" : ""}`} />
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        </div>
      </div>

      {/* 뺀 이유: 들여다보는 카드가 바뀔 때마다 떠오른다. 자리를 남겨 두어 문구가 바뀌어도 화면이 밀리지 않는다.
          중-7: 글자를 한 단계 키우고(14→15px) 본문 색을 밝게 해서 빨리 읽히게 했다.
          아래 얇은 게이지가 카드가 빠질 때까지 줄어들어, 얼마나 더 머무는지 보인다 */}
      <div aria-hidden className="flex min-h-[84px] w-full max-w-[320px] flex-col items-center text-center">
        {reason && (
          <div key={focus} className="home-rise flex w-full flex-col items-center" style={{ animationDuration: `${REASON_MS}ms` }}>
            <p className="text-[15px] leading-relaxed text-ink/90">
              <span className="font-semibold text-ink">〈{reason.title}〉</span> {reason.reason}
            </p>
            <span className="mt-2 block h-0.5 w-16 overflow-hidden rounded-full bg-white/10">
              <span className="home-read block h-full w-full rounded-full bg-amber/70" style={{ "--read-ms": `${readMs(reason.reason)}ms` } as CSSProperties} />
            </span>
          </div>
        )}
      </div>

      {/* 연출이 길어진 만큼, 기다리기 싫으면 바로 결과로 갈 수 있다. 뺀 이유는 결과 화면의 고민했던 후보에서 다시 볼 수 있다.
          버튼이 사라져도 자리는 남겨 둔다. 자리가 빠지면 무대가 커지면서 카드가 한 번 튀어 보인다 */}
      <button
        type="button"
        onClick={onDone}
        disabled={stage !== "floating"}
        className={`min-h-11 cursor-pointer px-3 text-xs text-ink-muted underline underline-offset-4 hover:text-ink ${stage === "floating" ? "" : "invisible"}`}
      >
        {copy.picking.skip}
      </button>
    </div>
  );
}
