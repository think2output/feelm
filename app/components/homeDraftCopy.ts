// ⚠️ 임시 문구. 화면 문구의 자리는 content/copy.ts(태오님 구역)다.
// 태오님 허락을 받으면 아래 값을 copy.ts의 input 칸으로 옮기고 이 파일을 지운다(쓰는 곳: HomeShell.tsx, tests/input.spec.ts).
// 문장은 11/30 태오 시안(data/v1.ts의 INPUT_HINTS)을 그대로 옮긴 것이다.
// 개인정보 안내 문구(한 줄 · ⓘ 말풍선)는 태오님이 copy.ts에 넣어 줘서(#99) 여기에 두지 않는다.
export const homeDraftCopy = {
  // 입력창 안에서 돌아가며 보이는 예시 문장. 지금의 copy.input.placeholder("예) 오늘 회사에서 혼나서 너무 지쳤어요")를 대신한다
  hintPrefix: "예)",
  hints: [
    "오늘 회사에서 혼나서 너무 지쳤어요",
    "아무것도 하기 싫은 일요일 밤이에요",
    "좋은 일이 있어서 들뜬 기분이에요",
    "친구랑 다투고 마음이 복잡해요",
    "혼자 있는 저녁이 조금 쓸쓸해요",
    "내일 발표라 자꾸 불안해요",
    "그냥 실컷 울고 싶은 날이에요",
  ],
} as const;
