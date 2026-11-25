import { NextResponse } from "next/server";
import { themes } from "@/data/themes";
import { discoverList, hasTmdbKey } from "@/lib/tmdb";

export const runtime = "nodejs";

// GET /api/themes?id=romance → { movies: ThemeMovie[] }
export async function GET(req: Request) {
  const id = new URL(req.url).searchParams.get("id");
  const theme = themes.find((t) => t.id === id);
  if (!theme) return NextResponse.json({ error: "unknown_theme" }, { status: 400 });
  if (!hasTmdbKey()) return NextResponse.json({ error: "no_key" }, { status: 503 });

  try {
    const movies = await discoverList(theme.genres);
    return NextResponse.json({ movies }, { headers: { "Cache-Control": "s-maxage=3600, stale-while-revalidate=86400" } });
  } catch (e) {
    console.error("[themes] failed:", e);
    return NextResponse.json({ error: "upstream_failed" }, { status: 502 });
  }
}
