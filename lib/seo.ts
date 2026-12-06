import type { Metadata } from "next";
import { products, projects, type Locale } from "./site";

// TODO: đặt NEXT_PUBLIC_SITE_URL thật khi có tên miền (không có dấu / cuối)
export const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

// Mọi đường dẫn (không gồm /vi, /en) để tạo sitemap
export const paths = [
  "", "/about", "/services", "/projects", "/products", "/contact", "/quote",
  "/faq", "/license", "/refund-support", "/terms", "/privacy",
  ...products.map((p) => `/products/${p.slug}`),
  ...projects.map((p) => `/projects/${p.slug}`),
];

export function pageMeta(lang: Locale, path: string, title?: string): Metadata {
  return {
    title,
    alternates: {
      canonical: `/${lang}${path}`,
      languages: { vi: `/vi${path}`, en: `/en${path}`, "x-default": `/vi${path}` },
    },
    openGraph: { title, url: `/${lang}${path}`, locale: lang === "vi" ? "vi_VN" : "en_US", siteName: "Khanh Dev", images: [`/${lang}/opengraph-image`] },
  };
}
