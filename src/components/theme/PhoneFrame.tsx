// /theme, /saved, /profile 단독 화면이 함께 쓰는 390px 폰 틀 (v1 시안과 같은 크기)
export default function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-dvh grid-cols-[minmax(0,1fr)] place-items-center bg-surface sm:py-6">
      <main className="no-scrollbar relative h-dvh w-full min-w-0 overflow-y-auto bg-bg px-4 py-6 sm:h-[844px] sm:max-h-[calc(100dvh-48px)] sm:w-[390px] sm:rounded-3xl sm:ring-1 sm:ring-line">
        {children}
      </main>
    </div>
  );
}
