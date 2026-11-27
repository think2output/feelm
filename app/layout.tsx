import type { Metadata, Viewport } from "next";
// 글꼴은 빌드 중 외부 네트워크에 의존하지 않도록 패키지로 넣는다. 이름은 app/globals.css의 --font-* 값과 맞춘다
import "@fontsource-variable/google-sans-flex"; // 영문·숫자 (한글이 없어서 한글은 Pretendard가 맡는다)
import "@fontsource/noto-serif-kr/400.css"; // 인사말, 영화 제목
import "@fontsource/noto-serif-kr/600.css";
import "./globals.css";
import { share } from "@/content/copy";
import GoogleAnalytics from "./components/GoogleAnalytics";

// 실제 서비스 주소. 공유 카드의 주소·이미지는 https://로 시작하는 전체 주소여야 해서 필요하다.
// Vercel이 빌드할 때 넣어 주는 값(대표 도메인, https:// 없이 들어온다)을 쓰고, 내 컴퓨터에서는 localhost로 둔다
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

// 모든 화면이 공통으로 쓰는 틀.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "feelm",
  description: "한 줄 쓰면 내 OTT에 있는 영화 딱 1편을 추천해 주는 감정 큐레이션",
  // 카카오톡·슬랙 등에 링크를 붙였을 때 보이는 카드. 문구는 content/copy.ts(서영님 구역)에서 가져온다.
  // 이미지는 app/opengraph-image.png(1200×630)를 Next.js가 알아서 카드 이미지로 붙인다 (탭 아이콘 app/icon.svg와 같은 방식)
  openGraph: {
    type: "website",
    url: "/",
    siteName: "feelm",
    locale: "ko_KR",
    title: share.title,
    description: share.description,
  },
  // X(트위터)용 카드. 큰 이미지 카드로 보여 준다
  twitter: {
    card: "summary_large_image",
    title: share.title,
    description: share.description,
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
      <body className="min-h-full flex flex-col">
        {children}
        <GoogleAnalytics />
      </body>
    </html>
  );
}
