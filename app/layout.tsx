import type { Metadata, Viewport } from "next";
// 빌드 중 Google Fonts 네트워크에 의존하지 않도록 패키지로 번들한다
import "@fontsource-variable/google-sans-flex"; // 영문·숫자 (한글 글리프 없음 → Pretendard가 담당)
import "@fontsource/noto-serif-kr/400.css";
import "@fontsource/noto-serif-kr/600.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "FEELM — 모바일 UI 시안",
  description: "홈 화면과 추천 결과 화면의 시안 A·B·C",
};

export const viewport: Viewport = {
  themeColor: "#121212",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
