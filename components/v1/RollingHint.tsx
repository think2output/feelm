"use client";

import { useEffect, useState } from "react";

type Props = {
  /** 돌아가며 보여 줄 예시 문장 */
  items: string[];
  /** 멈춤. 입력창에 들어가 있는 동안에는 글자가 움직이지 않게 한다 */
  paused?: boolean;
};

const STAY_MS = 3200; // 한 문장이 머무는 시간
const ROLL_MS = 550; // 다음 문장으로 굴러 올라가는 시간

// 입력창 안의 예시 문장(2026-11-30 태오). 슬롯처럼 지금 문장이 위로 빠지고 다음 문장이 아래에서 올라온다.
// 어떤 말을 적어도 되는지 여러 예를 보여 주려는 것이라, 한 문장씩 천천히 바꾼다.
// 진짜 placeholder가 아니라 입력창 위에 얹은 글자다. 그래서 눌러도 입력창이 눌리고(pointer-events-none),
// 화면 읽기 프로그램은 읽지 않는다(aria-hidden. 입력창 이름은 label이 따로 알려 준다).
// 움직임 줄이기 설정이면 굴러가지 않고 글자만 바뀐다
export default function RollingHint({ items, paused = false }: Props) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (paused || items.length < 2) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % items.length), STAY_MS);
    return () => window.clearInterval(id);
  }, [paused, items.length]);

  const prev = (i - 1 + items.length) % items.length;

  return (
    <span aria-hidden className="pointer-events-none absolute inset-y-0 left-6 right-14 flex items-center text-base text-ink-muted">
      <span className="shrink-0">예)&nbsp;</span>
      <span className="relative h-6 min-w-0 flex-1 overflow-hidden">
        {items.map((text, n) => (
          <span
            key={text}
            className={`absolute inset-0 truncate leading-6 transition-[translate,opacity] ease-[cubic-bezier(0.3,0.7,0.3,1)] motion-reduce:transition-none ${
              n === i ? "translate-y-0 opacity-100" : n === prev ? "-translate-y-full opacity-0" : "translate-y-full opacity-0"
            }`}
            style={{ transitionDuration: `${ROLL_MS}ms` }}
          >
            {text}
          </span>
        ))}
      </span>
    </span>
  );
}
