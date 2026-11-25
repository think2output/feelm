import "server-only";

// Vercel은 서버 복사본(인스턴스)을 띄웠다 지워요. 이 파일의 변수는 복사본마다 따로 있어서,
// "이 복사본이 새로 뜬 뒤 첫 요청"이면 true를 한 번만 돌려줘요. GA cold_start 값으로 써요.
let firstRequest = true;

export function takeColdStart(): boolean {
  const value = firstRequest;
  firstRequest = false;
  return value;
}
