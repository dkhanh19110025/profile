import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import { base } from "@/lib/seo";
import { locales } from "@/lib/site";
import { load } from "./dictionaries";
import "../globals.css";

export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { t } = await load(params);
  return {
    metadataBase: new URL(base),
    title: { default: t.brand, template: `%s | ${t.brand}` },
    description: t.meta.description,
  };
}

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
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-12">{children}</main>
        <footer className="mt-12 border-t border-line">
          <div className="mx-auto flex max-w-6xl flex-wrap items-start justify-between gap-8 px-4 py-10 text-sm text-muted">
            <div className="max-w-xs">
              <p className="font-bold text-text">{t.brand}</p>
              <p className="mt-2">{t.meta.description}</p>
            </div>
            <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 gap-y-2">
              {(
                [["reviews", "reviews"], ["faq", "faq"], ["license", "license"], ["refund-support", "refund"], ["terms", "terms"], ["privacy", "privacy"]] as const
              ).map(([path, key]) => (
                <Link key={path} href={`/${lang}/${path}`} className="hover:text-accent">
                  {t.footerLinks[key]}
                </Link>
              ))}
            </nav>
          </div>
          <p className="border-t border-line py-4 text-center text-xs text-muted">
            © {t.brand}. {t.footer}
          </p>
        </footer>
      </body>
    </html>
  );
}
