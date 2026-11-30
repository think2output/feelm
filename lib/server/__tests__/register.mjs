// 테스트 실행 때 .ts 직접 불러오기 위한 로더를 등록한다.
// 실행법: node --import ./lib/server/__tests__/register.mjs --test lib/server/__tests__/<파일>.test.mjs
// 파일을 하나씩 지정한다. 폴더를 통째로 넘기면 이 Windows PC에서는 실패한다.
import { register } from "node:module";

register("./ts-loader.mjs", import.meta.url);
