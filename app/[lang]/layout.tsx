import type { Metadata } from "next";
import Header from "@/components/Header";
import { locales } from "@/lib/site";
import { load } from "./dictionaries";
import "../globals.css";

export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export const metadata: Metadata = {
  title: { default: "Khanh Dev", template: "%s | Khanh Dev" },
  description: "Web development services and ready-made templates.",
};

// Chạy trước khi vẽ để không bị nháy sai màu (theo thietke.md mục 8)
const themeScript = `try{var t=localStorage.getItem("theme");if(!t)t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.setAttribute("data-theme",t)}catch(e){}`;

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang, t } = await load(params);
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <Header lang={lang} brand={t.brand} nav={t.nav} />
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">{children}</main>
        <footer className="border-t border-line py-6 text-center text-sm text-muted">
          © {t.brand}. {t.footer}
        </footer>
      </body>
    </html>
  );
}
