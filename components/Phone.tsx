import Link from "next/link";
import { Bell, Clapperboard, Heart, House, Sparkles, User } from "lucide-react";

const tabs = [
  { id: "home", label: "홈", Icon: House },
  { id: "ai", label: "AI 추천", Icon: Sparkles },
  { id: "theme", label: "테마", Icon: Clapperboard },
  { id: "saved", label: "찜", Icon: Heart },
  { id: "me", label: "내 정보", Icon: User },
] as const;

type Props = {
  children: React.ReactNode;
  /** 홈 탭과 로고를 누르면 시안의 처음 화면으로 돌아간다 */
  onHome: () => void;
  /** 화면 전체에 까는 배경(스틸컷 등). 헤더·본문·하단 탭 아래에 놓인다 */
  backdrop?: React.ReactNode;
};

// 시안 한 장의 틀: 헤더 → 본문 → 하단 탭. 휴대폰에서는 화면 전체, 넓은 화면에서는 390×844 틀 안에 보인다.
export default function Phone({ children, onHome, backdrop }: Props) {
  return (
    <div className="grid min-h-dvh grid-cols-[minmax(0,1fr)] place-items-center bg-surface sm:py-6">
      <div className="relative flex h-dvh w-full min-w-0 flex-col overflow-clip bg-bg sm:h-[844px] sm:max-h-[calc(100dvh-48px)] sm:w-[390px] sm:rounded-3xl sm:ring-1 sm:ring-line">
        {backdrop}

        <header className="relative z-10 flex h-[76px] shrink-0 items-center gap-3 p-4">
          <button type="button" onClick={onHome} aria-label="FEELM 홈" className="flex min-h-11 cursor-pointer items-center rounded-lg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo/feelm-horizontal.svg" width={716} height={230} alt="" draggable={false} className="h-8 w-auto" />
          </button>
          <button
            type="button"
            aria-label="알림"
            className="ml-auto grid size-11 cursor-pointer place-items-center rounded-full text-ink-muted transition-colors duration-200 hover:bg-white/5 hover:text-ink"
          >
            <Bell size={18} aria-hidden />
          </button>
          <div className="size-9 shrink-0 rounded-full bg-gradient-to-br from-amber/70 to-[#7a4a1c] ring-1 ring-line" aria-hidden />
        </header>

        <main className="no-scrollbar relative z-10 flex min-h-0 flex-1 flex-col overflow-y-auto overflow-x-clip">{children}</main>

        <nav aria-label="하단 메뉴" className="relative z-10 flex shrink-0 justify-between border-t border-line bg-bg/90 px-2 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl">
          {tabs.map(({ id, label, Icon }) => {
            const active = id === "home";
            return (
              <button
                key={id}
                type="button"
                aria-current={active ? "page" : undefined}
                onClick={active ? onHome : undefined}
                className={`flex min-h-14 w-16 cursor-pointer flex-col items-center justify-center gap-1 text-xs ${active ? "font-medium text-amber" : "text-ink-muted"}`}
              >
                <span className="relative">
                  <Icon size={20} aria-hidden />
                  {id === "saved" && <span aria-hidden className="absolute -right-1.5 -top-1 size-2 rounded-full bg-amber" />}
                </span>
                {label}
              </button>
            );
          })}
        </nav>

        <Link
          href="/drafts"
          className="absolute left-1/2 top-1 z-20 -translate-x-1/2 rounded-full px-2 text-[11px] text-ink-muted/70 underline-offset-2 hover:text-ink hover:underline"
        >
          시안 목록
        </Link>
      </div>
    </div>
  );
}
