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

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/75 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
        <Link href={`/${lang}`} className="mr-2 flex items-center gap-2 whitespace-nowrap font-bold tracking-tight">
          <span aria-hidden="true" className="grid size-8 place-items-center rounded-xl bg-gradient-to-br from-accent to-[var(--grad-end)] text-sm font-extrabold text-ink">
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
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors hover:text-text ${active(k) ? "bg-card2 text-text" : "text-muted"}`}
            >
              {nav[k]}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <Link href={switched} aria-label={`Switch language to ${other}`} className="grid h-10 min-w-10 place-items-center rounded-full border border-line bg-card px-2 text-xs font-bold uppercase text-muted hover:text-accent">
            {other}
          </Link>
          <button type="button" onClick={toggleTheme} aria-label="Toggle light/dark theme" className="grid size-10 cursor-pointer place-items-center rounded-full border border-line bg-card text-muted hover:text-accent">
            <svg className="hidden size-[18px] [[data-theme=light]_&]:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
            </svg>
            <svg className="hidden size-[18px] [[data-theme=dark]_&]:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
          </button>
          <Link href={`/${lang}/quote`} className="btn hidden !py-2.5 text-sm sm:inline-flex">
            {nav.quote}
          </Link>

          {/* Menu di động: <details> không cần JS, key theo đường dẫn để tự đóng khi chuyển trang */}
          <details key={path} className="relative md:hidden">
            <summary aria-label="Menu" className="grid size-10 list-none place-items-center rounded-full border border-line bg-card [&::-webkit-details-marker]:hidden">
              <Icon name="menu" />
            </summary>
            <div className="card absolute right-0 top-12 grid w-56 gap-1 p-2">
              {links.map((k) => (
                <Link key={k} href={`/${lang}/${k}`} className="rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-card2">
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
