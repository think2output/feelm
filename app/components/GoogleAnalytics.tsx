import Script from "next/script";
import { APP_VERSION, GA_ID, TEAM_KEY } from "@/lib/client/analytics";

// GA4 설치 (측정 계획서 1번). 측정 ID는 브라우저에 그대로 보이는 공개 값이다.
// 내 컴퓨터에서 개발할 때(npm run dev)는 붙이지 않는다. 테스트 클릭이 실제 데이터에 섞이지 않게 하려는 것.
//
// 맨 처음 설정(config)에 공통 값을 넣어 두면, GA가 알아서 보내는 page_view에도 같이 붙는다.
// - app_version: 서비스 버전 (계획서 2-1)
// - traffic_type=internal: 팀원 접속 표시. ?team=1로 한 번 들어오면 브라우저에 기억한다 (계획서 2-3). ?team=0이면 지운다
const init = `
window.dataLayer = window.dataLayer || [];
window.gtag = function () { window.dataLayer.push(arguments); };
(function () {
  var common = { app_version: ${JSON.stringify(APP_VERSION)} };
  try {
    var team = new URLSearchParams(location.search).get("team");
    if (team === "1") localStorage.setItem(${JSON.stringify(TEAM_KEY)}, "1");
    if (team === "0") localStorage.removeItem(${JSON.stringify(TEAM_KEY)});
    if (localStorage.getItem(${JSON.stringify(TEAM_KEY)}) === "1") common.traffic_type = "internal";
  } catch (e) {}
  window.gtag("js", new Date());
  window.gtag("config", ${JSON.stringify(GA_ID)}, common);
})();
`;

export default function GoogleAnalytics() {
  if (process.env.NODE_ENV !== "production") return null;
  return (
    <>
      <Script id="ga-init" strategy="afterInteractive">
        {init}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
    </>
  );
}
