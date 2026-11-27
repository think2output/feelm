import V1App from "@/components/v1/V1App";

// 비교 시안(2026-11-27): 방향을 먼저 묻지 않고 바로 1편을 보여 준 뒤, 결과 화면에서 반응으로 좁혀 가는 흐름(폰 틀).
// 지금 흐름은 /v1 그대로 두고 나란히 비교한다
export default function V1Show() {
  return <V1App flow="show" />;
}
