import { Clapperboard, Heart, House, Trophy, User } from "lucide-react";
import { copy } from "@/content/copy";

export type Tab = "home" | "rank" | "theme" | "saved" | "me";

const TABS = [
  { id: "home", Icon: House },
  { id: "rank", Icon: Trophy },
  { id: "theme", Icon: Clapperboard },
  { id: "saved", Icon: Heart },
  { id: "me", Icon: User },
] as const;

type Props = { tab: Tab; onTab: (tab: Tab) => void; savedDot?: boolean };

// 모바일 하단 탭 다섯 칸 (v1 시안): 홈 · 랭킹 · 테마 · 찜 · 내 정보.
// 탭은 56px 이상, 선택된 탭은 앰버 글자. 찜한 영화가 있으면 찜에 앰버 점이 붙는다. 아이폰 홈 막대 높이만큼 아래 여백을 더한다.
export function BottomNav({ tab, onTab, savedDot = false }: Props) {
  return (
    <nav aria-label={copy.nav.bottomLabel} className="relative z-10 flex shrink-0 justify-around border-t border-line bg-bg/90 px-1 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl">
      {TABS.map(({ id, Icon }) => {
        const on = tab === id;
        const dot = id === "saved" && savedDot;
        return (
          <button
            key={id}
            type="button"
            aria-current={on ? "page" : undefined}
            onClick={() => onTab(id)}
            className={`flex min-h-14 min-w-0 flex-1 cursor-pointer flex-col items-center justify-center gap-1 text-xs transition-colors duration-200 ${on ? "font-medium text-amber" : "text-ink-muted hover:text-ink"}`}
          >
            <span className="relative">
              <Icon size={20} aria-hidden fill={id === "saved" && on ? "currentColor" : "none"} />
              {dot && <span aria-hidden className="absolute -right-1.5 -top-1 size-2 rounded-full bg-amber" />}
            </span>
            {copy.nav.tabs[id]}
            {dot && <span className="sr-only">({copy.nav.savedDot})</span>}
          </button>
        );
      })}
    </nav>
  );
}

// 넓은 화면(1024px~)의 왼쪽 메뉴. 하단 탭과 같은 다섯 칸을 세로로 놓는다. 좁으면 숨고 하단 탭이 대신 나온다.
// 맨 위 로고는 심벌만 쓰고, 누르면 처음 화면으로 돌아간다.
export function SideNav({ tab, onTab, savedDot = false, onLogo }: Props & { onLogo: () => void }) {
  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r border-line bg-surface/50 px-3 py-5 lg:flex">
      <button type="button" onClick={onLogo} aria-label={copy.logoLabel} className="home-press mb-6 ml-1 grid size-11 cursor-pointer place-items-center rounded-xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo/feelm-symbol.svg" width={180} height={230} alt="" draggable={false} className="h-8 w-auto" />
      </button>
      <nav aria-label={copy.nav.sideLabel} className="flex flex-col gap-1">
        {TABS.map(({ id, Icon }) => {
          const on = tab === id;
          const dot = id === "saved" && savedDot;
          return (
            <button
              key={id}
              type="button"
              aria-current={on ? "page" : undefined}
              onClick={() => onTab(id)}
              className={`home-press flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3 text-sm ${on ? "bg-amber/10 font-medium text-amber-soft" : "text-ink-muted hover:bg-white/5 hover:text-ink"}`}
            >
              <span className="relative">
                <Icon size={18} aria-hidden fill={id === "saved" && on ? "currentColor" : "none"} />
                {dot && <span aria-hidden className="absolute -right-1.5 -top-1 size-2 rounded-full bg-amber" />}
              </span>
              {copy.nav.tabs[id]}
              {dot && <span className="sr-only">({copy.nav.savedDot})</span>}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
