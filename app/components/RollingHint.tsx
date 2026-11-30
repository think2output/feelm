"use client";

import { useEffect, useState } from "react";

type Props = {
  /** 문장 앞에 늘 붙어 있는 말 ("예)") */
  prefix: string;
  /** 돌아가며 보여 줄 예시 문장 */
  items: readonly string[];
  /** 멈춤. 입력창에 들어가 있는 동안에는 글자가 움직이지 않게 한다 */
  paused?: boolean;
};

const STAY_MS = 3200; // 한 문장이 머무는 시간
const ROLL_MS = 550; // 다음 문장으로 굴러 올라가는 시간
const FADE_MS = 200; // 움직임 줄이기 설정에서 문장이 바뀌는 시간

// 입력창 안의 예시 문장 (11/30 태오 시안). 슬롯처럼 지금 문장이 위로 빠지고 다음 문장이 아래에서 올라온다.
// 어떤 말을 적어도 되는지 여러 예를 보여 주려는 것이라, 한 문장씩 천천히 바꾼다.
// 진짜 placeholder가 아니라 입력창 위에 얹은 글자다. 그래서 눌러도 입력창이 눌리고(pointer-events-none),
// 화면 읽기 프로그램은 읽지 않는다(aria-hidden. 입력창 이름은 label이 따로 알려 준다).
// - 사용자가 눌러서 생기는 움직임이 아니라 혼자 도는 안내라서, 화면의 다른 반응(0.3초 안쪽)보다 느리게 굴린다.
// - 키프레임이 아니라 전환으로 만든다. 도중에 멈추거나(입력창을 누름) 사라져도(글자를 씀) 어색하게 끊기지 않는다.
// - 움직이는 것은 translate와 opacity뿐이라 가볍다.
// - 움직임 줄이기 설정이면 굴러가지 않고 제자리에서 옅어졌다 바뀐다(움직임만 빼고 바뀌는 것은 알 수 있게).
export default function RollingHint({ prefix, items, paused = false }: Props) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (paused || items.length < 2) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % items.length), STAY_MS);
    return () => window.clearInterval(id);
  }, [paused, items.length]);

  const prev = (i - 1 + items.length) % items.length;

  return (
    <span aria-hidden data-rolling-hint className="pointer-events-none absolute inset-y-0 left-6 right-14 flex items-center text-base text-ink-muted">
      <span className="shrink-0">{prefix}&nbsp;</span>
      <span className="relative h-6 min-w-0 flex-1 overflow-hidden">
        {items.map((text, n) => (
          <span
            key={text}
            data-current={n === i ? "" : undefined}
            // 지금 문장은 제자리, 방금 문장은 위로 빠진 자리, 나머지는 아래에서 기다린다
            className={`home-hint-line absolute inset-0 truncate leading-6 ${
              n === i ? "translate-y-0 opacity-100" : n === prev ? "-translate-y-full opacity-0" : "translate-y-full opacity-0"
            }`}
            style={{ "--hint-roll": `${ROLL_MS}ms`, "--hint-fade": `${FADE_MS}ms` } as React.CSSProperties}
          >
            {text}
          </span>
        ))}
      </span>
    </span>
  );
}
