import { handleRecommend } from "@/lib/server/recommend";

// API 입구만 담당해요. 처리 로직은 lib/server/recommend.ts에 있어요.
export async function POST(request: Request) {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    raw = null; // JSON이 아니면 handleRecommend가 invalid_input으로 돌려줘요
  }
  // Vercel이 넣어 주는 실제 접속 IP. 여러 개면 첫 번째가 사용자예요.
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  const { status, body } = handleRecommend(raw, ip);
  return Response.json(body, { status });
}
