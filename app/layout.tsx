import type { Metadata, Viewport } from "next";
// 글꼴은 빌드 중 외부 네트워크에 의존하지 않도록 패키지로 넣는다. 이름은 app/globals.css의 --font-* 값과 맞춘다
import "@fontsource-variable/google-sans-flex"; // 영문·숫자 (한글이 없어서 한글은 Pretendard가 맡는다)
import "@fontsource/noto-serif-kr/400.css"; // 인사말, 영화 제목
import "@fontsource/noto-serif-kr/600.css";
import "./globals.css";

// 모든 화면이 공통으로 쓰는 틀. GA 스크립트는 GA 작업 때 여기에 추가한다.
export const metadata: Metadata = {
  title: "feelm",
  description: "한 줄 쓰면 내 OTT에 있는 영화 딱 1편을 추천해 주는 감정 큐레이션",
  icons: {
    icon: [
      { url: "/icons/favicon.svg", type: "image/svg+xml" },
      { url: "/icons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#121212",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <head>
        {/* 한글 글꼴(Pretendard). 쓰이는 글자 조각만 받아 오는 CSS */}
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="" />
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css" />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
