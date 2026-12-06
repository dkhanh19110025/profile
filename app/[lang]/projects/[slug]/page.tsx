import Link from "next/link";
import { notFound } from "next/navigation";
import BrowserFrame from "@/components/BrowserFrame";
import Icon from "@/components/Icon";
import { pageMeta } from "@/lib/seo";
import { locales, projects } from "@/lib/site";
import { load } from "../../dictionaries";

export const generateStaticParams = () =>
  locales.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })));

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { lang } = await load(params);
  const { slug } = await params;
  return pageMeta(lang, `/projects/${slug}`, projects.find((x) => x.slug === slug)?.name[lang]);
}

export default async function Project({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { lang, t } = await load(params);
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const service = t.services.items.find((i) => i.id === p.type);
  const sections = [
    [t.projects.problem, p.problem[lang]],
    [t.projects.solution, p.solution[lang]],
    [t.projects.result, p.result[lang]],
  ];

  return (
    <div>
      <Link href={`/${lang}/projects`} className="font-medium text-muted underline-offset-4 hover:text-accent hover:underline">← {t.projects.back}</Link>
      <div className="mt-8 grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <BrowserFrame variant={p.variant} className="h-fit" />

        <div className="grid content-start gap-7">
          <div>
            <p className="flex flex-wrap gap-2 text-xs font-semibold">
              <Link href={`/${lang}/services#${p.type}`} className="rounded-full bg-accent/12 px-3 py-1 text-accent">{service?.name}</Link>
              {p.sample && <span className="rounded-full border border-line px-3 py-1 text-muted">{t.projects.sample}</span>}
            </p>
            <h1 className="mt-4 text-[clamp(2.4rem,5vw,3.8rem)]">{p.name[lang]}</h1>
            <p className="mt-4 text-lg text-muted">{p.summary[lang]}</p>
            <p className="mt-4 flex flex-wrap gap-2">
              {p.tech.map((x) => <span key={x} className="rounded-full border border-line bg-card px-3 py-1 text-sm font-medium">{x}</span>)}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn-ghost">{t.projects.visit}</a>
            <Link href={`/${lang}/quote?type=${p.type}`} className="btn">
              {t.projects.similar} <Icon name="arrow" className="size-4" />
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {sections.map(([h, body]) => (
          <section key={h} className="surface p-7">
            <h2 className="text-2xl">{h}</h2>
            <p className="mt-3 text-muted">{body}</p>
          </section>
        ))}
      </div>

      {p.quote && (
        <figure className="surface mt-6 p-8">
          <blockquote className="font-display text-2xl font-semibold leading-snug">“{p.quote[lang]}”</blockquote>
          <figcaption className="mt-4 text-muted">{p.quote.author}</figcaption>
        </figure>
      )}
    </div>
  );
}
