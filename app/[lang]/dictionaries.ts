import { notFound } from "next/navigation";
import { hasLocale, type Locale } from "@/lib/site";

const dictionaries = {
  vi: () => import("./dictionaries/vi.json").then((m) => m.default),
  en: () => import("./dictionaries/en.json").then((m) => m.default),
};

// Dùng trong mọi layout/page: kiểm tra locale rồi lấy từ điển
export async function load(params: Promise<{ lang: string }>) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return { lang: lang as Locale, t: await dictionaries[lang]() };
}
