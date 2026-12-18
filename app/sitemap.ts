import type { MetadataRoute } from "next";

// 站点 sitemap：仅覆盖仓库当前已入库的三个静态路由。
// 路由命名沿用仓库现有页面（/、/features、/faq），后续若经线上核对出现新增页面再补。
const BASE_URL = "https://ncharacter.online";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    {
      url: `${BASE_URL}/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/features`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/faq`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
