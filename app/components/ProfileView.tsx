"use client";

import { ChevronRight, Clapperboard, Heart } from "lucide-react";
import { copy } from "@/content/copy";
import { THEMES } from "./navDummy";

export type ProfileLink = "saved" | "theme";

type Props = { savedCount: number; onNavigate: (id: ProfileLink) => void };

// 내 정보 탭 (v1 시안). 로그인이 없어서 "게스트"로 보여 주고, 찜한 영화와 테마별 영화로 가는 줄만 둔다
export default function ProfileView({ savedCount, onNavigate }: Props) {
  const links = [
    { id: "saved", label: copy.profile.saved, desc: copy.profile.savedCount(savedCount), Icon: Heart },
    { id: "theme", label: copy.profile.theme, desc: copy.profile.themeCount(THEMES.length), Icon: Clapperboard },
  ] as const;

  return (
    <section className="flex flex-col">
      <header className="mb-4">
        <h1 className="font-serif text-xl font-semibold">{copy.profile.title}</h1>
      </header>

      <div className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-5">
        <div aria-hidden className="size-16 shrink-0 rounded-full bg-gradient-to-br from-amber/70 to-[#7a4a1c] ring-1 ring-line" />
        <div className="min-w-0">
          <p className="font-medium">{copy.profile.guest}</p>
          <p className="mt-0.5 text-xs text-ink-muted">{copy.profile.guestGuide}</p>
        </div>
      </div>

      <ul className="mt-4 flex flex-col gap-2">
        {links.map(({ id, label, desc, Icon }) => (
          <li key={id}>
            <button
              type="button"
              onClick={() => onNavigate(id)}
              className="home-press flex min-h-14 w-full cursor-pointer items-center gap-3 rounded-2xl border border-line bg-surface px-4 text-left hover:border-amber/40"
            >
              <Icon size={18} aria-hidden className="text-amber" />
              <span className="flex-1 text-sm">{label}</span>
              <span className="text-xs text-ink-muted">{desc}</span>
              <ChevronRight size={16} aria-hidden className="text-ink-muted" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
