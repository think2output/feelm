import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/client/site";

// 사이트맵(/sitemap.xml): 검색엔진에 이 사이트의 페이지 목록을 알려 준다. feelm은 첫 화면 하나뿐이다
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl, changeFrequency: "weekly", priority: 1 }];
}
