import type { ReactNode } from "react";
import type { DirectionId } from "@/types/api";

// 방향 선택지 왼쪽에 놓는 표정 아이콘 (v1 시안). Figma의 `Icon/face-*` 컴포넌트에서 내보낸 모양 그대로다.
// 24×24, 선 굵기 2.2, 끝은 둥글게. 색은 글자색(currentColor)을 따라가서 강조된 칩에서는 앰버가 된다.
// 표정은 칩 문구가 아니라 방향 ID에 붙는다. 문구가 감정마다 달라도 같은 방향이면 같은 표정이다.
const line = { fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const eye = (cx: number, cy: number) => <circle cx={cx} cy={cy} r={1.8} fill="currentColor" />;

const FACES: Record<DirectionId, ReactNode> = {
  // 실컷 울기: 처진 입과 눈물 한 방울
  cry: (
    <>
      {eye(8, 8.5)}
      {eye(16, 8.5)}
      <path d="M8 18C10.6667 15.3333 13.3333 15.3333 16 18" {...line} />
      <circle cx={16} cy={12.8} r={1.1} fill="currentColor" />
    </>
  ),
  // 위로받기: 감은 눈과 잔잔한 미소
  comfort: (
    <>
      <path d="M6 9.5C7.33333 7.83333 8.66667 7.83333 10 9.5" {...line} />
      <path d="M14 9.5C15.3333 7.83333 16.6667 7.83333 18 9.5" {...line} />
      <path d="M8.5 15C10.8333 17 13.1667 17 15.5 15" {...line} />
    </>
  ),
  // 기분 전환: 윙크와 한쪽으로 올라간 입
  shift: (
    <>
      {eye(8, 8.5)}
      <path d="M14.2 8.5H17.8" {...line} />
      <path d="M7.5 14.5C10.5 17.8333 13.6667 17.3333 17 13" {...line} />
    </>
  ),
  // 이 기분 그대로: 일자 입
  stay: (
    <>
      {eye(8, 8.5)}
      {eye(16, 8.5)}
      <path d="M8 16.5H16" {...line} />
    </>
  ),
  // 아무 생각 없이 쉬기: 감긴 눈과 풀어진 입
  rest: (
    <>
      <path d="M6.2 9H9.8" {...line} />
      <path d="M14.2 9H17.8" {...line} />
      <path d="M7.5 16.5C9 15.1667 10.5 15.1667 12 16.5C13.5 17.8333 15 17.8333 16.5 16.5" {...line} />
    </>
  ),
  // 힘 얻기: 크게 벌린 웃는 입
  energy: (
    <>
      {eye(8, 7.5)}
      {eye(16, 7.5)}
      <path
        d="M6.5 13H17.5C17.5 14.4587 16.9205 15.8576 15.8891 16.8891C14.8576 17.9205 13.4587 18.5 12 18.5C10.5413 18.5 9.14236 17.9205 8.11091 16.8891C7.07946 15.8576 6.5 14.4587 6.5 13Z"
        {...line}
        fill="currentColor"
      />
    </>
  ),
  // 웃기: 웃느라 접힌 눈
  laugh: (
    <>
      <path d="M6 9.5L8 7.3L10 9.5" {...line} />
      <path d="M14 9.5L16 7.3L18 9.5" {...line} />
      <path d="M6.5 13.5C10.1667 18.5 13.8333 18.5 17.5 13.5" {...line} />
    </>
  ),
  // 짜릿함·몰입: 동그랗게 벌어진 입
  thrill: (
    <>
      {eye(8, 7.5)}
      {eye(16, 7.5)}
      <circle cx={12} cy={16} r={2.8} {...line} />
    </>
  ),
  // 속 풀기: 꾹 다문 지그재그 입
  vent: (
    <>
      {eye(8, 8.5)}
      {eye(16, 8.5)}
      <path d="M6.5 17.5L9.25 15L12 17.5L14.75 15L17.5 17.5" {...line} />
    </>
  ),
  // 생각·여운: 한쪽을 보는 눈과 비스듬한 입
  think: (
    <>
      {eye(9, 8)}
      {eye(17, 8)}
      <path d="M8 17.5L16 15" {...line} />
    </>
  ),
};

export default function FaceIcon({ kind, size = 24, className = "" }: { kind: DirectionId; size?: number; className?: string }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 24 24" className={className}>
      {FACES[kind]}
    </svg>
  );
}
