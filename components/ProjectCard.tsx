import Link from "next/link";
import BrowserFrame from "./BrowserFrame";
import GlowCard from "./GlowCard";
import Icon from "./Icon";
import type { Locale, projects } from "@/lib/site";

export default function ProjectCard({
  lang, p, typeLabel, sampleLabel, details,
}: { lang: Locale; p: (typeof projects)[number]; typeLabel: string; sampleLabel: string; details: string }) {
  return (
    <GlowCard className="surface h-full transition-transform duration-300 hover:-translate-y-1">
      <Link href={`/${lang}/projects/${p.slug}`} className="group flex h-full flex-col gap-5 p-4 sm:p-5">
        <div className="overflow-hidden rounded-2xl bg-card2 p-4 sm:p-6">
          <BrowserFrame variant={p.variant} className="transition-transform duration-500 group-hover:scale-[1.03]" />
        </div>
        <div className="px-1">
          <p className="flex flex-wrap gap-2 text-xs font-semibold">
            <span className="rounded-full bg-accent/12 px-3 py-1 text-accent">{typeLabel}</span>
            {p.sample && <span className="rounded-full border border-line px-3 py-1 text-muted">{sampleLabel}</span>}
          </p>
          <h3 className="mt-3 text-xl">{p.name[lang]}</h3>
          <p className="mt-1 text-sm text-muted">{p.summary[lang]}</p>
        </div>
        <span className="mt-auto flex items-center gap-1.5 px-1 text-sm font-semibold text-accent">
          {details}
          <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      </Link>
    </GlowCard>
  );
}
