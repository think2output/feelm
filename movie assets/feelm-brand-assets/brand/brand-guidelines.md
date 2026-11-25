# FEELM Brand Identity & Production Asset Guidelines

## 1. Brand Overview
- **Brand Name**: FEELM (Feel + Film)
- **Category**: Voice & Text Emotion-Based Movie Recommendation & Archive Service
- **Core User Journey**: Express Emotion (감정 표현) → Movie Recommendation (영화 추천) → Save Movie Card (영화 카드 저장)
- **Brand Mood**: Warmth (따뜻함), Serenity (고요함), Cinematic Night (시네마틱한 밤), Archive of Feelings (감정의 기록)

---

## 2. Logo System & Preservation Rules
FEELM의 심벌은 **감정을 담은 종이가 접히며 알파벳 'F'를 형성하는 구조적 모티프**입니다.

### Key Geometric Invariants
1. **3-Plane Isometric Ribbon Fold**: 상단 날개(Upper Wing), 중앙 접힘 바(Center Bar), 하단 기둥(Lower Stem)이 `±20°` 등각 투영 축을 따라 유기적으로 맞물립니다.
2. **Soft Corner Radii & Rolled Spine Crease**: 종이의 물성과 따뜻한 감성을 전달하기 위해 외곽 모서리와 좌측 접힘 축에 정교한 곡률(`R6`~`R22`)을 유지합니다.
3. **Outlined Geometric Wordmark**: `FEELM` 대문자 워드마크는 넓은 자간(Generous Tracking)과 모던 산세리프 비례를 유지하며, 모든 배포용 SVG에서 폰트 의존성 제거를 위해 `<path>` 아웃라인으로 변환되어 있습니다.

### Clearspace & Minimum Size
- **Minimum Clearspace**: 심벌 높이(`H`)의 **25% (`0.25H`)** 이상을 상하좌우 안전 여백으로 확보합니다.
- **Minimum Scale Floor**:
  - **Horizontal Logo**: 최소 높이 `20px` (권장 Navbar 높이 `24px`~`32px`)
  - **Symbol Only**: 최소 크기 `16px × 16px` (`16px` 이하에서는 단순화된 `icons/favicon.svg` 사용)

---

## 3. Color System (Dark Mode First)

| Token Name | Hex | RGB | Usage |
| :--- | :--- | :--- | :--- |
| **Background** | `#121212` | `rgb(18, 18, 18)` | 기본 앱 배경, 앱 아이콘 마스터 배경 |
| **Primary Amber** | `#F5A623` | `rgb(245, 166, 35)` | 브랜드 핵심 컬러, 단색 앰버 로고, 주요 인터랙션 강조 |
| **Light Amber** | `#FFC15A` | `rgb(255, 193, 90)` | 심벌 상단 하이라이트, 호버 상태, 보조 액센트 |
| **Off White** | `#F4F4F5` | `rgb(244, 244, 245)` | 기본 워드마크 컬러, 단색 화이트 로고, 본문 텍스트 |

> **Monochrome Rule**: `feelm-amber.svg` 및 `feelm-white.svg` 단색 로고에는 그라디언트나 그림자를 사용하지 않으며, `currentColor` 기반으로 설계되어 CSS `color` 속성으로 즉시 색상을 제어할 수 있습니다.

---

## 4. Directory & File Inventory

```text
feelm-brand-assets/
├── logo/
│   ├── feelm-horizontal.svg   # 메인 가로형 로고 (심벌 + 워드마크, 투명 배경)
│   ├── feelm-horizontal.png   # 메인 가로형 로고 고해상도 PNG (1600×514)
│   ├── feelm-symbol.svg       # 접힌 종이 F 심벌 단독 SVG (180×230 viewBox)
│   ├── feelm-symbol.png       # 심벌 단독 고해상도 PNG (800×1022)
│   ├── feelm-wordmark.svg     # FEELM 아웃라인 워드마크 단독 SVG
│   ├── feelm-wordmark.png     # FEELM 워드마크 단독 고해상도 PNG
│   ├── feelm-amber.svg        # 단색 앰버(#F5A623) 로고 (currentColor 지원)
│   ├── feelm-amber.png        # 단색 앰버(#F5A623) 로고 투명 PNG
│   ├── feelm-white.svg        # 단색 오프화이트(#F4F4F5) 로고 (currentColor 지원)
│   └── feelm-white.png        # 단색 오프화이트(#F4F4F5) 로고 투명 PNG
├── icons/
│   ├── favicon.ico            # 멀티 해상도 파비콘 (16x16, 32x32, 48x48 포함)
│   ├── favicon.svg            # 16px 소형 크기 최적화 벡터 파비콘
│   ├── favicon-16x16.png      # 16×16 브라우저 탭 파비콘
│   ├── favicon-32x32.png      # 32×32 레티나 브라우저 파비콘
│   ├── apple-touch-icon.png   # 180×180 iOS 홈 화면 아이콘 (#121212 배경)
│   ├── icon-192.png           # 192×192 Android / PWA 표준 아이콘
│   ├── icon-512.png           # 512×512 PWA 스플래시 및 스토어 아이콘
│   └── app-icon-1024.png      # 1024×1024 앱 아이콘 정사각형 마스터
├── social/
│   └── feelm-og-image.png     # 1200×630 소셜 공유용 Open Graph 이미지
└── brand/
    ├── color-tokens.css       # CSS 변수 및 테마 토큰 정의
    └── brand-guidelines.md    # 브랜드 아이덴티티 가이드 문서
```
