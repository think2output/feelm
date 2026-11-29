import { connection } from "next/server";
import { takeColdStart } from "@/lib/server/coldStart";
import { warmDb } from "@/lib/server/movieSearch";
import { ragReady } from "@/lib/server/recommendRag";
import type { WarmResponse } from "@/types/api";

// 첫 화면이 열릴 때 1번 불러서 서버 복사본을 미리 깨워요.
// 여기서 첫 요청 표시를 써 버려야, 뒤이은 추천 요청이 cold_start=false로 정확히 기록돼요.
export async function GET() {
  // cacheComponents 설정에서는 GET이 빌드 때 미리 만들어질 수 있어요. 요청마다 실제로 실행되게 해요.
  await connection();
  takeColdStart();
  // 추천 RAG가 켜져 있으면 DB도 미리 깨운다(첫 검색이 느려 임시 로직으로 넘어가는 것을 막으려고). 꺼져 있으면 DB를 부르지 않는다
  if (ragReady()) await warmDb();
  return Response.json({ ok: true } satisfies WarmResponse);
}
