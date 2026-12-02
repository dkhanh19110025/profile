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
