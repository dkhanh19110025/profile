"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Nav = Record<"products" | "services" | "projects" | "about" | "contact" | "quote", string>;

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

  const links = ["products", "services", "projects", "about", "contact"] as const;

  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-5 gap-y-2 px-4 py-3">
        <Link href={`/${lang}`} className="mr-auto font-bold tracking-tight">
          {brand}
        </Link>
        <nav aria-label="Main" className="flex flex-wrap gap-x-4 text-sm text-muted">
          {links.map((k) => (
            <Link key={k} href={`/${lang}/${k}`} className="hover:text-accent">
              {nav[k]}
            </Link>
          ))}
        </nav>
        <Link href={switched} className="text-sm font-semibold uppercase text-muted hover:text-accent">
          {other}
        </Link>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle light/dark theme"
          className="grid size-9 place-items-center rounded-full border border-line bg-card"
        >
          <svg className="size-4 hidden [[data-theme=light]_&]:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
          </svg>
          <svg className="size-4 hidden [[data-theme=dark]_&]:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </svg>
        </button>
        <Link href={`/${lang}/quote`} className="btn !py-2 text-sm">
          {nav.quote}
        </Link>
      </div>
    </header>
  );
}
