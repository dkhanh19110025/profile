import Link from "next/link";
import BrowserFrame from "./BrowserFrame";
import Icon from "./Icon";
import { vnd, type Locale, type products } from "@/lib/site";

export default function ProductCard({
  lang, p, index, details,
}: { lang: Locale; p: (typeof products)[number]; index: number; details: string }) {
  return (
    <Link href={`/${lang}/products/${p.slug}`} className="card card-hover group flex flex-col gap-4 p-4">
      <BrowserFrame hue={(index * 47 + 215) % 360} />
      <div className="px-1">
        <h3 className="font-semibold">{p.name[lang]}</h3>
        <p className="mt-1 text-sm text-muted">{p.desc[lang]}</p>
        <p className="mt-2 text-xs text-muted">{p.tech.join(" · ")}</p>
      </div>
      <div className="mt-auto flex items-center justify-between px-1">
        <span className="font-bold">{vnd(p.standard)}</span>
        <span className="flex items-center gap-1 text-sm font-medium text-accent">
          {details}
          <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
