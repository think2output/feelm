"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { RotateCw } from "lucide-react";
import { sampleThemeMovies, THEME_GROUPS, themes, type ThemeMovie } from "@/data/themes";
import ThemeMovieCard, { ThemeMovieCardSkeleton } from "./ThemeMovieCard";

const ghostBtn =
  "press inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border border-line px-4 text-sm text-ink transition-colors duration-200 hover:border-amber/50 hover:text-amber-soft";

// 390px 폰 틀 안에서만 쓰므로 화면이 넓어져도 두 칸이다
const grid = "grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-3"; // 폰 틀에서는 두 칸, 넓은 화면에서는 폭에 맞춰 늘어난다

type Props = {
  // 찜 상태를 부모가 관리하면 넘기고, 안 넘기면 이 화면 안에서만 기억한다
  isSaved?: (id: number) => boolean;
  onToggleSave?: (m: ThemeMovie) => void;
  // true면 TMDB를 부르지 않고 저장소에 있는 포스터로 만든 예시 목록을 보여 준다 (v1 시안의 테마 탭)
  sample?: boolean;
};

// 1차 FEELM 테마별 영화 화면. 테마 칩을 고르면 TMDB에서 장르별 영화 12편을 불러온다.
export default function ThemeView({ isSaved, onToggleSave, sample = false }: Props) {
  const [themeId, setThemeId] = useState(themes[0].id);
  const [movies, setMovies] = useState<ThemeMovie[] | null>(null);
  const [error, setError] = useState<"no_key" | "failed" | null>(null);
  const [localSaved, setLocalSaved] = useState<Set<number>>(new Set());
  const cache = useRef(new Map<string, ThemeMovie[]>());
  const theme = themes.find((t) => t.id === themeId)!;

  const saved = isSaved ?? ((id: number) => localSaved.has(id));
  const toggle =
    onToggleSave ??
    ((m: ThemeMovie) =>
      setLocalSaved((prev) => {
        const next = new Set(prev);
        if (next.has(m.id)) next.delete(m.id);
        else next.add(m.id);
        return next;
      }));

  const load = useCallback(async (id: string) => {
    if (sample) {
      setMovies(sampleThemeMovies(id));
      return;
    }
    const hit = cache.current.get(id);
    if (hit) {
      setMovies(hit);
      return;
    }
    setMovies(null);
    setError(null);
    try {
      const res = await fetch(`/api/themes?id=${id}`);
      if (res.status === 503) {
        setError("no_key");
        return;
      }
      if (!res.ok) throw new Error(String(res.status));
      const { movies } = (await res.json()) as { movies: ThemeMovie[] };
      cache.current.set(id, movies);
      setMovies(movies);
    } catch {
      setError("failed");
    }
  }, [sample]);

  useEffect(() => {
    load(themeId);
  }, [themeId, load]);

  return (
    <section className="flex flex-col">
      <header className="mb-4 flex flex-col gap-1">
        <h2 className="font-serif text-xl font-semibold">테마별 영화</h2>
        <p className="text-sm text-ink-muted">{theme.desc}</p>
      </header>

      {/* 두 줄: "언제 볼까요"(상황) · "어떤 여운이 남을까요"(끝맛). 줄 제목이 질문이라 칩을 다 읽지 않아도 고를 수 있다 */}
      <div role="tablist" aria-label="테마 선택" className="mb-5 flex flex-col gap-3">
        {THEME_GROUPS.map((g) => (
          <div key={g.id} role="group" aria-label={g.label} className="flex flex-col gap-2">
            <p className="text-xs font-medium text-ink-muted">{g.label}</p>
            <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
              {themes
                .filter((t) => t.group === g.id)
                .map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={t.id === themeId}
                    onClick={() => setThemeId(t.id)}
                    className={`press min-h-11 shrink-0 cursor-pointer rounded-full border px-4 text-sm transition-colors duration-200 ${
                      t.id === themeId
                        ? "border-amber/60 bg-amber/15 font-medium text-amber-soft"
                        : "border-line bg-surface/70 text-ink-muted hover:border-amber/40 hover:text-ink"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
            </div>
          </div>
        ))}
      </div>

      {error ? (
        <div className="grid place-items-center gap-4 rounded-3xl border border-dashed border-line px-4 py-16 text-center">
          <p className="text-sm text-ink-muted">
            {error === "no_key" ? "TMDB 키가 없어요. .env.local에 TMDB_ACCESS_TOKEN을 넣어 주세요." : "영화 목록을 불러오지 못했어요."}
          </p>
          {error === "failed" && (
            <button type="button" onClick={() => load(themeId)} className={ghostBtn}>
              <RotateCw size={14} aria-hidden />
              다시 시도
            </button>
          )}
        </div>
      ) : movies === null ? (
        <ul aria-busy="true" aria-label="불러오는 중" className={grid}>
          {Array.from({ length: 6 }, (_, i) => (
            <ThemeMovieCardSkeleton key={i} />
          ))}
        </ul>
      ) : (
        <ul className={grid}>
          {movies.map((m, i) => (
            <ThemeMovieCard key={`${themeId}-${m.id}`} movie={m} saved={saved(m.id)} onToggleSave={toggle} index={i} />
          ))}
        </ul>
      )}

      {sample && <p className="mt-5 text-center text-[11px] leading-relaxed text-ink-muted">화면 구성을 보여 주는 예시 목록이에요.</p>}
    </section>
  );
}
