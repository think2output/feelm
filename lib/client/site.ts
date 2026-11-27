// 실제 서비스 주소. 공유 카드·사이트맵처럼 https://로 시작하는 전체 주소가 필요한 곳에서 쓴다.
// Vercel이 빌드할 때 넣어 주는 값(대표 도메인, https:// 없이 들어온다)을 쓰고, 내 컴퓨터에서는 localhost로 둔다
export const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";
