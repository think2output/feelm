import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/client/site";

// 검색엔진 안내문(/robots.txt): 어디를 수집해도 되는지와 사이트맵 위치를 알려 준다.
// 화면은 수집해도 되고, 서버와 대화하는 주소(/api/)는 수집하지 않게 한다
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
