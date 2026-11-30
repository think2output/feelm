import V1App from "@/components/v1/V1App";

// 비교 시안(2026-11-30) 웹 배치: 처음 온 사람에게 홈보다 먼저 "어디서 보세요?" 한 가지만 묻는 첫 화면.
// 지금 흐름은 /v1/web 그대로 두고 나란히 비교한다
export default function V1WebFirst() {
  return <V1App web first />;
}
