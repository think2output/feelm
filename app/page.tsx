import V1App from "@/components/v1/V1App";

// 첫 화면 = v1 최종 시안. 화면 폭이 1024px 이상이면 웹 배치, 그보다 좁으면 모바일 배치가 된다.
// 이전 시안(A·B·C)과 오브 확인 화면은 /drafts에 모아 두었다.
export default function Home() {
  return <V1App web />;
}
