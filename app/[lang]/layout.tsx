import type { Metadata } from "next";
import { Be_Vietnam_Pro, Bricolage_Grotesque } from "next/font/google";
import Link from "next/link";
import Header from "@/components/Header";
import { base } from "@/lib/seo";
import { locales } from "@/lib/site";
import { load } from "./dictionaries";
import "../globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin", "latin-ext", "vietnamese"], variable: "--font-bricolage" });
const body = Be_Vietnam_Pro({ subsets: ["latin", "latin-ext", "vietnamese"], weight: ["400", "500", "600", "700"], variable: "--font-body" });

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
const themeScript = `document.documentElement.classList.add("js");try{var t=localStorage.getItem("theme");if(!t)t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.setAttribute("data-theme",t)}catch(e){}`;

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang, t } = await load(params);
  return (
    <html lang={lang} suppressHydrationWarning className={`${display.variable} ${body.variable}`}>
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <Header lang={lang} brand={t.brand} nav={t.nav} />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-24 pt-16">{children}</main>
        <footer className="border-t border-line">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="flex items-center gap-2.5 font-display text-xl font-bold">
                <span aria-hidden="true" className="grid size-8 place-items-center rounded-full bg-accent text-sm text-ink">{t.brand[0]}</span>
                {t.brand}
              </p>
              <p className="mt-4 max-w-sm text-muted">{t.meta.description}</p>
            </div>
            <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 gap-y-3 text-[15px] md:justify-self-end">
              {(
                [["reviews", "reviews"], ["faq", "faq"], ["license", "license"], ["refund-support", "refund"], ["terms", "terms"], ["privacy", "privacy"]] as const
              ).map(([path, key]) => (
                <Link key={path} href={`/${lang}/${path}`} className="text-muted transition-colors hover:text-accent">
                  {t.footerLinks[key]}
                </Link>
              ))}
            </nav>
          </div>
          <p className="border-t border-line py-5 text-center text-sm text-muted">
            © {t.brand}. {t.footer}
          </p>
        </footer>
      </body>
    </html>
  );
}
