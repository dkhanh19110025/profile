import Link from "next/link";
import BrowserFrame from "./BrowserFrame";
import GlowCard from "./GlowCard";
import Icon from "./Icon";
import { vnd, type Locale, type products } from "@/lib/site";

export default function ProductCard({
  lang, p, index, details, large = false,
}: { lang: Locale; p: (typeof products)[number]; index: number; details: string; large?: boolean }) {
  return (
    <GlowCard className="surface h-full transition-transform duration-300 hover:-translate-y-1">
      <Link href={`/${lang}/products/${p.slug}`} className="group flex h-full flex-col gap-5 p-4 sm:p-5">
        <div className="overflow-hidden rounded-2xl bg-card2 p-4 sm:p-6">
          <BrowserFrame variant={index} className="transition-transform duration-500 group-hover:scale-[1.03]" />
        </div>
        <div className="flex items-start justify-between gap-4 px-1">
          <div>
            <h3 className={large ? "text-3xl" : "text-xl"}>{p.name[lang]}</h3>
            <p className={`mt-1 text-muted ${large ? "max-w-md" : "text-sm"}`}>{p.desc[lang]}</p>
          </div>
          <span className="shrink-0 font-display text-lg font-bold">{vnd(p.standard)}</span>
        </div>
        <span className="mt-auto flex items-center gap-1.5 px-1 text-sm font-semibold text-accent">
          {details}
          <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      </Link>
    </GlowCard>
  );
}
