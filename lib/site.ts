// TODO: thay bằng thông tin thật của bạn
export const site = {
  zalo: "https://zalo.me/0000000000",
  email: "you@example.com",
  facebook: "https://facebook.com/",
  github: "https://github.com/",
};

export const locales = ["vi", "en"] as const;
export type Locale = (typeof locales)[number];
export const hasLocale = (l: string): l is Locale => (locales as readonly string[]).includes(l);

// 6 sản phẩm mẫu: thay bằng sản phẩm thật. price = VND
export const products = Array.from({ length: 6 }, (_, i) => ({
  slug: `template-${i + 1}`,
  name: { vi: `Template ${i + 1}`, en: `Template ${i + 1}` },
  desc: {
    vi: "Mô tả ngắn của sản phẩm. Cập nhật nội dung thật.",
    en: "Short product description. Replace with real content.",
  },
  tech: ["Next.js", "Tailwind CSS"],
  standard: 500_000 + i * 100_000,
  extended: 1_500_000 + i * 300_000,
  demo: "#",
}));

export const vnd = (n: number) => new Intl.NumberFormat("vi-VN").format(n) + "đ";

export const serviceTypes = ["landing", "business", "shop"] as const;
export type ServiceType = (typeof serviceTypes)[number];

// TODO: giá mẫu (VND), thay bằng giá thật. null = báo giá theo yêu cầu
export const servicePrice: Record<ServiceType, number | null> = { landing: 2_000_000, business: 6_000_000, shop: null };

export const stack = ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"];

// 3 dự án mẫu: thay bằng dự án thật và đặt sample: false. quote chỉ hiện khi có nhận xét thật của khách
export const projects = serviceTypes.map((type, i) => ({
  slug: `project-${i + 1}`,
  type,
  variant: i,
  tech: ["Next.js", "Tailwind CSS"],
  url: "#",
  sample: true,
  name: { vi: `Dự án mẫu ${i + 1}`, en: `Sample project ${i + 1}` },
  summary: {
    vi: "Mô tả ngắn của dự án. Cập nhật nội dung thật.",
    en: "Short project description. Replace with real content.",
  },
  problem: {
    vi: "Khách cần gì và đang gặp khó khăn gì. Cập nhật nội dung thật.",
    en: "What the client needed and what was going wrong. Replace with real content.",
  },
  solution: {
    vi: "Mình đã giải quyết thế nào. Cập nhật nội dung thật.",
    en: "How I solved it. Replace with real content.",
  },
  result: {
    vi: "Kết quả đo được (tốc độ, đơn hàng, liên hệ...). Cập nhật nội dung thật.",
    en: "Measurable outcome (speed, orders, leads...). Replace with real content.",
  },
  quote: null as null | { vi: string; en: string; author: string },
}));
