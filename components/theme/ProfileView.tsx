"use client";

import { ChevronRight, Clapperboard, Heart } from "lucide-react";

export type ProfileLink = "saved" | "theme";

type Props = { savedCount: number; onNavigate: (id: ProfileLink) => void };

// 1차 FEELM '프로필' 화면. 1차에 있던 '나의 영화 일기'(추천 기록)와 '설정'은 2차에 해당 화면이 없어서 빼고,
// 대신 '테마별 영화'로 가는 줄을 넣었다.
export default function ProfileView({ savedCount, onNavigate }: Props) {
  const links: { id: ProfileLink; label: string; desc: string; Icon: typeof Heart }[] = [
    { id: "saved", label: "찜한 영화", desc: `${savedCount}편`, Icon: Heart },
    { id: "theme", label: "테마별 영화", desc: "8가지 테마", Icon: Clapperboard },
  ];

  return (
    <section className="flex flex-col">
      <header className="mb-4">
        <h2 className="font-serif text-xl font-semibold">내 정보</h2>
      </header>

      <div className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-5">
        {/* 프로필 이미지는 추후 추가 */}
        <div aria-hidden className="size-16 shrink-0 rounded-full bg-gradient-to-br from-amber/70 to-[#7a4a1c] ring-1 ring-line" />
        <div className="min-w-0">
          <p className="font-medium">게스트</p>
          <p className="mt-0.5 text-xs text-ink-muted">로그인 없이 이 브라우저에 기록을 저장해요</p>
        </div>
      </div>

      <ul className="mt-4 flex flex-col gap-2">
        {links.map(({ id, label, desc, Icon }) => (
          <li key={id}>
            <button
              type="button"
              onClick={() => onNavigate(id)}
              className="press flex min-h-14 w-full cursor-pointer items-center gap-3 rounded-2xl border border-line bg-surface px-4 text-left transition-colors duration-200 hover:border-amber/40"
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
