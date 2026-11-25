// 서버에서만 부른다. 키는 .env.local의 TMDB_ACCESS_TOKEN (v3 API Key 32자, v4 Read Access Token 둘 다 지원)
import type { ThemeMovie } from "@/data/themes";

export const IMG = "https://image.tmdb.org/t/p/w500";

type Movie = { id: number; title: string; original_title: string; overview: string; poster_path: string | null };

export function hasTmdbKey() {
  return Boolean(process.env.TMDB_ACCESS_TOKEN);
}

function auth(): { headers: Record<string, string>; query: string } {
  const key = process.env.TMDB_ACCESS_TOKEN ?? "";
  if (!key) throw new Error("TMDB_ACCESS_TOKEN is not set");
  return key.length > 40 ? { headers: { Authorization: `Bearer ${key}` }, query: "" } : { headers: {}, query: `&api_key=${key}` };
}

// 장르별 평점 높은 순 (투표 3000개 이상). 1차와 같은 조건
export async function discoverList(genres: string, limit = 12): Promise<ThemeMovie[]> {
  const { headers, query } = auth();
  const params = new URLSearchParams({
    language: "ko-KR",
    with_genres: genres,
    sort_by: "vote_average.desc",
    "vote_count.gte": "3000",
  });
  const res = await fetch(`https://api.themoviedb.org/3/discover/movie?${params}${query}`, {
    headers,
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error(`TMDB ${res.status}`);
  const data = (await res.json()) as { results: Movie[] };
  return data.results
    .filter((m) => m.poster_path)
    .slice(0, limit)
    .map((m) => ({
      id: m.id,
      title: m.original_title,
      titleKo: m.title,
      blurb: m.overview.slice(0, 70) || "줄거리 정보가 아직 없어요.",
      poster: `${IMG}${m.poster_path}`,
    }));
}
