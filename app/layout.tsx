import type { Metadata } from "next";
import "./globals.css";

// 모든 화면이 공통으로 쓰는 틀. GA 스크립트는 GA 작업 때 여기에 추가한다.
export const metadata: Metadata = {
  title: "feelm",
  description: "한 줄 쓰면 내 OTT에 있는 영화 딱 1편을 추천해 주는 감정 큐레이션",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
