import type { MetadataRoute } from "next";

const SITE_URL = "https://www.ewontech.kr";

// 페이지 내용을 실제로 수정했을 때만 해당 날짜를 갱신하세요.
const UPDATED = {
  home: "2026-12-24",
  company: "2026-12-14",
  business: "2026-12-14",
  contact: "2026-12-14",
};

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, lastModified: UPDATED.home, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/company`, lastModified: UPDATED.company, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/business`, lastModified: UPDATED.business, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/contact`, lastModified: UPDATED.contact, changeFrequency: "yearly", priority: 0.6 },
  ];
}
