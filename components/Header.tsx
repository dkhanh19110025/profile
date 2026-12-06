"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";

type Nav = Record<"products" | "services" | "projects" | "about" | "contact" | "quote", string>;
const links = ["products", "services", "projects", "about", "contact"] as const;

export default function Header({ lang, brand, nav }: { lang: "vi" | "en"; brand: string; nav: Nav }) {
  const path = usePathname();
  const other = lang === "vi" ? "en" : "vi";
  const switched = path.replace(/^\/(vi|en)/, `/${other}`);

  const toggleTheme = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  const active = (k: string) => path.startsWith(`/${lang}/${k}`);
  const iconBtn = "grid size-10 cursor-pointer place-items-center rounded-full text-muted transition-colors hover:bg-card2 hover:text-text";

  return (
    <header className="sticky top-3 z-40 px-3">
      {/* Thanh điều hướng nổi, kính mờ */}
      <div className="mx-auto flex h-16 max-w-5xl items-center gap-2 rounded-full border border-line bg-card/70 pl-5 pr-3 shadow-[var(--shadow)] backdrop-blur-xl">
        <Link href={`/${lang}`} className="mr-3 flex items-center gap-2.5 whitespace-nowrap font-display text-lg font-bold tracking-tight">
          <span aria-hidden="true" className="grid size-8 place-items-center rounded-full bg-accent text-sm text-ink">
            {brand[0]}
          </span>
          {brand}
        </Link>

        <nav aria-label="Main" className="hidden gap-1 md:flex">
          {links.map((k) => (
            <Link
              key={k}
              href={`/${lang}/${k}`}
              aria-current={active(k) ? "page" : undefined}
              className={`rounded-full px-4 py-2 text-[15px] font-medium transition-colors hover:text-text ${active(k) ? "bg-card2 text-text" : "text-muted"}`}
            >
              {nav[k]}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <Link href={switched} aria-label={`Switch language to ${other}`} className={`${iconBtn} text-xs font-bold uppercase`}>
            {other}
          </Link>
          <button type="button" onClick={toggleTheme} aria-label="Toggle light/dark theme" className={iconBtn}>
            <svg className="hidden size-[18px] [[data-theme=light]_&]:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
            </svg>
            <svg className="hidden size-[18px] [[data-theme=dark]_&]:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
          </button>
          <Link href={`/${lang}/quote`} className="btn ml-1 hidden !px-5 !py-2.5 text-sm sm:inline-flex">
            {nav.quote}
          </Link>

          {/* Menu di động: <details> không cần JS, key theo đường dẫn để tự đóng khi chuyển trang */}
          <details key={path} className="relative md:hidden">
            <summary aria-label="Menu" className={`${iconBtn} list-none [&::-webkit-details-marker]:hidden`}>
              <Icon name="menu" />
            </summary>
            <div className="surface absolute right-0 top-14 grid w-60 gap-1 !rounded-3xl p-2">
              {links.map((k) => (
                <Link key={k} href={`/${lang}/${k}`} className="rounded-2xl px-4 py-2.5 text-sm font-medium hover:bg-card2">
                  {nav[k]}
                </Link>
              ))}
              <Link href={`/${lang}/quote`} className="btn mt-1 text-sm">
                {nav.quote}
              </Link>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
