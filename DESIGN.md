# FEELM 디자인 가이드

1차 FEELM(`movie_film`)의 `claude.md` 디자인 부분을 옮겨 온 문서예요.
1장은 원문 그대로고, 2장은 실제 코드(`movie_film/src/app/globals.css`)에 쓰인 값이에요. 값이 다르면 2장을 따라 주세요.

---

## 1. 디자인 시스템 및 스타일 가이드 (원문)
- **컨셉**: 다이어리/시네마틱 감성의 다크 모드 (Dark Mode Only)
- **배경색**: 딥 블랙 / 차콜 그레이 계열의 어두운 배경 (`#121212` 또는 유사한 다크톤)
- **포인트 컬러**: 웜 앰버 / 골드 오렌지 계열 (`#F5A623` 또는 따뜻한 감성의 오렌지/골드톤 - 음성 마이크 및 활성화 버튼에 적용)
- **타이포그래피**: 가독성이 좋은 모던 sans-serif (예: Pretendard), 대사 텍스트는 감성적인 이탤릭체 및 넉넉한 행간 부여
- **UI 컴포넌트 스타일**: 둥근 모서리(Border Radius), 은은한 글래스모피즘(Glassmorphism) 또는 카드형 레이아웃, 호버 시 부드러운 트랜지션

---

## 2. 실제 코드 값 (Tailwind v4 `@theme`)

### 색
| 토큰 | 값 | 쓰는 곳 |
|---|---|---|
| `--color-bg` | `#121212` | 페이지 배경 |
| `--color-surface` | `#1a1a1c` | 카드, 입력창 |
| `--color-surface-2` | `#222226` | 한 단계 위 표면(말풍선 등) |
| `--color-line` | `rgb(255 255 255 / 0.08)` | 테두리, 구분선 |
| `--color-ink` | `#f4f4f5` | 본문 글자 |
| `--color-ink-muted` | `#a1a1aa` | 보조 글자 |
| `--color-amber` | `#f5a623` | 주요 버튼, 마이크, 선택 상태, 포커스 링 |
| `--color-amber-soft` | `#ffc15a` | 호버·선택된 글자 |
| `--color-rec` | `#f87171` | 녹음 중 표시 |
| `--color-adult` | `#dc2626` | 청소년 관람불가 배지 |
| `--color-ember` | `#e8590c` | AI 오브의 깊은 주황 |
| `--color-glow` | `#ffe2a8` | AI 오브의 밝은 빛 |
| `--color-lavender` | `#c4b5fd` | 추천 연출 보조색(잔광 끝에만 옅게) |

강조색은 앰버 하나만 써요. 앰버는 주요 버튼, 마이크, 선택 상태에만 쓰고 장식에는 쓰지 않아요.

### 글꼴
| 토큰 | 값 | 쓰는 곳 |
|---|---|---|
| `--font-sans` | `"Pretendard Variable", Pretendard, system-ui, -apple-system, "Segoe UI", sans-serif` | 기본(본문). 한글·영문·숫자 모두 Pretendard로 나와요 |
| `--font-serif` | `"Noto Serif KR", serif` | 인사말, 영화 제목, 대사 |

글꼴은 이 두 개만 써요(QA 하-4). 둘 다 패키지로 사이트에 포함돼 있어서(`app/layout.tsx`) 기기에 깔려 있지 않아도 같은 글꼴로 보여요. 뒤에 적힌 시스템 글꼴은 글꼴 파일을 받기 전 잠깐만 쓰여요.

한국어는 어절 중간에서 줄이 바뀌지 않게 `word-break: keep-all`을 써요.

### 모양 · 움직임
- 버튼, 칩, 입력창: `rounded-full` / 카드: `rounded-2xl`(16px)
- 주요 버튼: `bg-amber text-black font-semibold`, 높이 44px 이상 / 보조 버튼: `border border-line`, 호버 시 `border-amber/50 text-amber-soft`
- 누르는 곳은 44px 이상
- 이징: `--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1)`
- 포커스: `outline: 2px solid var(--color-amber); outline-offset: 2px`
- `prefers-reduced-motion`을 켜면 애니메이션을 끄기

### 참고
- 전체 디자인 시스템(컴포넌트, 화면 14개): Figma https://www.figma.com/design/RgPit6KEmHAgYa7SO1k0NZ/FEELM
- 브랜드 가이드(로고 규칙, 색 토큰): `movie_film/feelm-brand-assets/brand/brand-guidelines.md`
- 브랜드 가이드와 코드의 색 값이 일부 달라요(표면색 3단계, 보조 글자 투명도). 어느 쪽으로 맞출지는 아직 정하지 않았어요.
