// 테스트에서 서버 .ts 파일을 그대로 불러오기 위한 Node 로더(모듈 해석 규칙 보충).
// Next.js가 알아서 해 주던 세 가지를 Node가 못 하므로 여기서 흉내 낸다.
//  1) "server-only": 패키지가 설치돼 있지 않다(Next가 빌드 때만 처리) → 빈 모듈로 대체
//  2) "@/..." 경로: 저장소 루트 기준 파일로 바꿔 준다(tsconfig의 paths와 같은 규칙)
//  3) 확장자 없는 경로("./openai"): 같은 이름의 .ts 파일이 있으면 그 파일로 연결
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

const ROOT = new URL("../../../", import.meta.url);

// 확장자가 없을 때만 .ts를 붙여 보고, 파일이 실제로 있을 때만 바꾼다.
function withTsExtension(url) {
  if (/\.[a-z]+$/i.test(url.pathname)) return url;
  const candidate = new URL(url.href + ".ts");
  return existsSync(fileURLToPath(candidate)) ? candidate : url;
}

export async function resolve(specifier, context, nextResolve) {
  if (specifier === "server-only") {
    return { url: "data:text/javascript,export {}", shortCircuit: true };
  }
  if (specifier.startsWith("@/")) {
    const url = withTsExtension(new URL(specifier.slice(2), ROOT));
    return nextResolve(url.href, context);
  }
  if (specifier.startsWith(".") && context.parentURL?.startsWith("file:")) {
    const url = withTsExtension(new URL(specifier, context.parentURL));
    if (url.href.endsWith(".ts")) return nextResolve(url.href, context);
  }
  return nextResolve(specifier, context);
}

// package.json에 "type"이 없어 .ts가 어떤 형식인지 Node가 경고하므로, ESM으로 못 박아 경고를 없앤다.
export async function load(url, context, nextLoad) {
  if (url.startsWith("file:") && url.endsWith(".ts")) {
    return nextLoad(url, { ...context, format: "module-typescript" });
  }
  return nextLoad(url, context);
}

