"use client";

import { useEffect, useRef } from "react";
import { Heart } from "lucide-react";

// 찜 하트 "Like burst" 움직임 (designbookmark.com/motion "Like burst"를 우리 시안에 맞게 다시 만든 것).
// - 하트 모양은 원래 시안 그대로(lucide Heart 18px). 원본의 SVG 하트는 쓰지 않는다.
// - 원본의 숫자 올라가기는 넣지 않는다(사용자 요청).
// - 색은 우리 토큰만: 채움·테두리 --color-amber, 튀는 점은 앰버 두 가지 + 글자색(원본은 무지개 8색).
// - 스프링 값은 원본과 같다: 찌그러짐 520/13, 채움 300/26. 점은 0.55초 동안 바깥으로 퍼지며 작아지고 사라진다.
// 원리: 찜하면 하트가 가로로 퍼지며 눌렸다가(0.6배에서 속도를 줘서) 튀어 오르고, 색이 차오르며, 둘레로 점 8개가 터진다.
//       찜을 풀면 살짝 눌렸다가(0.85배) 돌아오고 색이 빠진다. 점은 터지지 않는다.

type Spring = { x: number; v: number; t: number; k: number; c: number };
const spring = (x: number, k: number, c: number): Spring => ({ x, v: 0, t: x, k, c });
const step = (s: Spring, dt: number) => {
  const a = -s.k * (s.x - s.t) - s.c * s.v;
  s.v += a * dt;
  s.x += s.v * dt;
};
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

const DOT_COLORS = ["var(--color-amber)", "var(--color-amber-soft)", "var(--color-ink)", "var(--color-amber-soft)", "var(--color-amber)", "var(--color-amber-soft)", "var(--color-ink)", "var(--color-amber-soft)"];
const DOT_ANGLES = DOT_COLORS.map((_, i) => (i / DOT_COLORS.length) * Math.PI * 2 + 0.2);
const BURST_S = 0.55;

export default function LikeBurstHeart({ on }: { on: boolean }) {
  const heartRef = useRef<HTMLSpanElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const dotsRef = useRef<(HTMLElement | null)[]>([]);
  const st = useRef({ H: spring(1, 520, 13), F: spring(on ? 1 : 0, 300, 26), bt: 9, raf: 0, last: 0, first: true });

  // 상태가 바뀔 때만 움직인다. 처음 그려질 때는 움직이지 않고 제자리에 둔다
  useEffect(() => {
    const s = st.current;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      // 움직임 줄이기: 튀어 오르지 않게 임계 감쇠로 바꾸고 점은 터뜨리지 않는다
      s.H.c = 2 * Math.sqrt(s.H.k);
      s.F.c = 2 * Math.sqrt(s.F.k);
    }
    if (s.first) {
      s.first = false;
      paint();
      return;
    }
    if (on) {
      s.H.x = 0.6;
      s.H.v = 9;
      s.F.t = 1;
      s.bt = reduce ? 9 : 0;
    } else {
      s.H.x = 0.85;
      s.H.v = 3;
      s.F.t = 0;
    }
    cancelAnimationFrame(s.raf);
    s.last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min((now - s.last) / 1000, 1 / 30);
      s.last = now;
      for (let i = 0; i < 4; i++) {
        step(s.H, dt / 4);
        step(s.F, dt / 4);
      }
      s.bt += dt;
      paint();
      const settled = Math.abs(s.H.x - s.H.t) < 0.001 && Math.abs(s.H.v) < 0.01 && Math.abs(s.F.x - s.F.t) < 0.001 && s.bt > BURST_S;
      if (settled) {
        s.H.x = s.H.t;
        s.F.x = s.F.t;
        paint();
      } else s.raf = requestAnimationFrame(loop);
    };
    s.raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(s.raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [on]);

  function paint() {
    const { H, F, bt } = st.current;
    const sq = H.x;
    // 세로로 눌리는 만큼 가로로 퍼진다(원본과 같은 식)
    if (heartRef.current) heartRef.current.style.transform = `scale(${(sq * (2 - Math.min(sq, 1.15))).toFixed(4)},${sq.toFixed(4)})`;
    const f = clamp(F.x, 0, 1);
    if (svgRef.current) {
      svgRef.current.style.fill = `color-mix(in srgb, var(--color-amber) ${(f * 100).toFixed(1)}%, transparent)`;
      svgRef.current.style.color = f > 0.5 ? "var(--color-amber)" : "#fff";
    }
    const k = clamp(bt / BURST_S, 0, 1);
    const e = 1 - Math.pow(1 - k, 3);
    dotsRef.current.forEach((el, i) => {
      if (!el) return;
      // 하트가 18px이라 원본(26px)보다 반경을 조금 줄였다. 버튼(44px) 밖으로 살짝 나가는 정도
      const r = 7 + e * (15 + (i % 2) * 4);
      el.style.opacity = k >= 1 ? "0" : (1 - k * k).toFixed(3);
      el.style.transform = `translate(${(Math.cos(DOT_ANGLES[i]) * r).toFixed(2)}px,${(Math.sin(DOT_ANGLES[i]) * r).toFixed(2)}px) scale(${(1 - 0.7 * k).toFixed(3)})`;
    });
  }

  return (
    <span aria-hidden className="relative grid size-[18px] place-items-center">
      <span aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 size-0">
        {DOT_COLORS.map((c, i) => (
          <i
            key={i}
            ref={(el) => {
              dotsRef.current[i] = el;
            }}
            className="absolute -left-[2px] -top-[2px] block size-1 rounded-full opacity-0"
            style={{ background: c }}
          />
        ))}
      </span>
      <span ref={heartRef} className="grid place-items-center will-change-transform">
        <Heart ref={svgRef} size={18} style={{ color: on ? "var(--color-amber)" : "#fff", fill: on ? "var(--color-amber)" : "transparent" }} />
      </span>
    </span>
  );
}
