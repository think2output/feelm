import "server-only";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

// 추적 기록: 추천 한 건이 "왜 그 영화였는지"를 파일로 남긴다 (설계서 8장).
// 어떤 감정·방향으로 읽었고, 검색에서 어떤 영화가 몇 점으로 올라왔고, 무엇이 왜 빠졌는지를 눈으로 확인하려는 것이다.
// RAG로 바꾸는 가장 큰 이유가 이 확인이다. 임시 로직은 AI가 기억으로 골라서 근거를 볼 방법이 없다.
//
// 개인정보 규칙: 사용자가 쓴 문장 원문은 기록에 넣지 않는다(부르는 쪽 책임, recommendRag.ts).
// 그래도 요약된 사정이 담기므로 **내 PC에서만** 남긴다.
//  - 환경변수 RECOMMEND_TRACE_DIR(폴더 경로)을 정해 준 경우에만 쓴다. 저장소 밖 폴더를 쓴다(git에 올라가지 않게).
//  - 배포 환경(Vercel이 VERCEL=1을 넣어 준다)에서는 환경변수가 있어도 쓰지 않는다.
//    배포 환경에 남기려면 PRD를 바꿔야 하는 일이라, 실수로 켜지지 않도록 코드에서 막아 둔다.

export function traceEnabled(): boolean {
  return Boolean(process.env.RECOMMEND_TRACE_DIR) && !process.env.VERCEL;
}

/** 기록 한 건을 <폴더>/<시각>-<무작위>.json으로 쓴다. 꺼져 있거나 쓰기에 실패하면 조용히 넘어간다(기록 때문에 추천이 멈추면 안 된다) */
export async function writeTrace(trace: Record<string, unknown>): Promise<void> {
  if (!traceEnabled()) return;
  try {
    const dir = process.env.RECOMMEND_TRACE_DIR as string;
    await mkdir(dir, { recursive: true });
    // 파일 이름에 ":"를 쓸 수 없어(Windows) "-"로 바꾼다. 같은 순간의 요청끼리 덮어쓰지 않게 무작위 글자를 붙인다
    const name = `${new Date().toISOString().replace(/[:.]/g, "-")}-${Math.random().toString(36).slice(2, 8)}.json`;
    await writeFile(path.join(dir, name), JSON.stringify(trace, null, 2), "utf8");
  } catch (e) {
    console.warn("trace failed:", e instanceof Error ? e.name : "unknown");
  }
}
