import { Clapperboard, Heart, House, Trophy, User } from "lucide-react";

export type Tab = "home" | "rank" | "theme" | "saved" | "me";

const tabs = [
  { id: "home", label: "홈", Icon: House },
  { id: "rank", label: "랭킹", Icon: Trophy },
  { id: "theme", label: "테마", Icon: Clapperboard },
  { id: "saved", label: "찜", Icon: Heart },
  { id: "me", label: "내 정보", Icon: User },
] as const;

// 모바일 하단 탭 다섯 칸: 홈 · 랭킹 · 테마 · 찜 · 내 정보. 기존 다섯 칸에서 AI 추천만 랭킹으로 바꿨다.
// 탭은 56px 이상, 선택된 탭은 앰버 글자. 찜한 영화가 있으면 찜에 앰버 점이 붙는다. 아이폰 홈 막대 높이만큼 아래 여백을 더한다.
export default function BottomNav({ tab, onTab, savedDot = false }: { tab: Tab; onTab: (tab: Tab) => void; savedDot?: boolean }) {
  return (
    <nav aria-label="하단 메뉴" className="relative z-10 flex shrink-0 justify-around border-t border-line bg-bg/90 px-1 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl">
      {tabs.map(({ id, label, Icon }) => {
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
            {label}
            {dot && <span className="sr-only">(찜한 영화 있음)</span>}
          </button>
        );
      })}
    </nav>
  );
}

// 웹 배치의 왼쪽 메뉴. 하단 탭과 같은 다섯 칸을 세로로 놓는다. 1024px보다 좁으면 숨고 하단 탭이 대신 나온다.
// 맨 위 로고는 심벌만 쓰고, 누르면 처음 화면으로 돌아간다.
export function SideNav({ tab, onTab, savedDot = false, onLogo }: { tab: Tab; onTab: (tab: Tab) => void; savedDot?: boolean; onLogo: () => void }) {
  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r border-line bg-surface/50 px-3 py-5 lg:flex">
      <button type="button" onClick={onLogo} aria-label="FEELM 처음으로" className="press mb-6 ml-1 grid size-11 cursor-pointer place-items-center rounded-xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo/feelm-symbol.svg" width={180} height={230} alt="" draggable={false} className="h-8 w-auto" />
      </button>
      <nav aria-label="메뉴" className="flex flex-col gap-1">
        {tabs.map(({ id, label, Icon }) => {
          const on = tab === id;
          const dot = id === "saved" && savedDot;
          return (
            <button
              key={id}
              type="button"
              aria-current={on ? "page" : undefined}
              onClick={() => onTab(id)}
              className={`press flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3 text-sm ${on ? "bg-amber/10 font-medium text-amber-soft" : "text-ink-muted hover:bg-white/5 hover:text-ink"}`}
            >
              <span className="relative">
                <Icon size={18} aria-hidden fill={id === "saved" && on ? "currentColor" : "none"} />
                {dot && <span aria-hidden className="absolute -right-1.5 -top-1 size-2 rounded-full bg-amber" />}
              </span>
              {label}
              {dot && <span className="sr-only">(찜한 영화 있음)</span>}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
