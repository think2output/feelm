import Script from "next/script";
import { APP_VERSION, GA_ID, MY_OTT_KEY, TEAM_KEY } from "@/lib/client/analytics";

// GA4 설치 (측정 계획서 1번). 측정 ID는 브라우저에 그대로 보이는 공개 값이다.
// 실제 서비스 주소에서만 붙인다. 내 컴퓨터와 PR 미리보기 주소의 테스트 클릭이 실제 데이터에 섞이지 않게 하려는 것.
//
// 맨 처음 설정(config)에 공통 값을 넣어 두면, GA가 알아서 보내는 page_view에도 같이 붙는다.
// - app_version: 서비스 버전 (계획서 2-1)
// - traffic_type=internal: 팀원 접속 표시. ?team=1로 한 번 들어오면 브라우저에 기억한다 (계획서 2-3). ?team=0이면 지운다
// - 사용자 속성 my_ott: 전에 고른 OTT가 브라우저에 남아 있으면 처음부터 붙인다 (계획서 7번). 고르는 순간에는 화면 코드가 다시 정한다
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
  try {
    var saved = JSON.parse(localStorage.getItem(${JSON.stringify(MY_OTT_KEY)}) || "null");
    if (Array.isArray(saved)) common.user_properties = { my_ott: saved.join(",") || "any" };
  } catch (e) {}
  window.gtag("js", new Date());
  window.gtag("config", ${JSON.stringify(GA_ID)}, common);
})();
`;

export default function GoogleAnalytics() {
  // VERCEL_ENV는 Vercel이 배포마다 넣어 주는 값이다: production(실제 서비스 주소) / preview(PR 미리보기 주소).
  // 내 컴퓨터에는 이 값이 없으므로, 개발 서버와 미리보기 주소에서는 GA가 붙지 않는다
  if (process.env.VERCEL_ENV !== "production") return null;
  return (
    <>
      <Script id="ga-init" strategy="afterInteractive">
        {init}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
    </>
  );
}
