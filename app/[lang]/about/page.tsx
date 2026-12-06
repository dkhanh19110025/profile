import Link from "next/link";
import Icon from "@/components/Icon";
import PageHeader from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";
import { products, projects, site, stack } from "@/lib/site";
import { load } from "../dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">) {
  const { lang, t } = await load(params);
  return pageMeta(lang, "/about", t.about.title);
}

export default async function About({ params }: PageProps<"/[lang]/about">) {
  const { lang, t } = await load(params);
  const a = t.about;
  const stats = [
    [products.length, a.stats.products],
    [projects.length, a.stats.projects],
    [30, a.stats.support],
  ];
  return (
    <div className="grid gap-20">
      <div>
        <PageHeader title={a.title} />
        <div className="grid items-center gap-10 md:grid-cols-[auto_1fr]">
          {/* TODO: thay bằng ảnh chân dung thật (next/image) */}
          <span aria-hidden="true" className="grid size-40 place-items-center rounded-full bg-accent font-display text-6xl font-bold text-ink md:size-52 md:text-7xl">
            {t.brand[0]}
          </span>
          <p className="max-w-3xl font-display text-[clamp(1.6rem,3.2vw,2.4rem)] font-semibold leading-snug tracking-tight">{a.body}</p>
        </div>
      </div>

      <dl className="grid gap-5 sm:grid-cols-3">
        {stats.map(([n, label]) => (
          <div key={label} className="surface p-7">
            <dt className="order-2 text-muted">{label}</dt>
            <dd className="font-display text-5xl font-bold text-accent">{n}</dd>
          </div>
        ))}
      </dl>

      <section>
        <h2 className="mb-8 text-[clamp(2rem,4.5vw,3.25rem)]">{a.stackTitle}</h2>
        <ul className="flex flex-wrap gap-3">
          {stack.map((x) => <li key={x} className="rounded-full border border-line bg-card px-5 py-2.5 font-medium">{x}</li>)}
        </ul>
      </section>

      <section>
        <h2 className="mb-8 text-[clamp(2rem,4.5vw,3.25rem)]">{a.timelineTitle}</h2>
        <ol className="max-w-2xl divide-y divide-line surface px-6">
          {a.timeline.map((x, i) => (
            <li key={i} className="grid gap-1 py-5 sm:grid-cols-[6rem_1fr] sm:gap-6">
              <b className="font-display text-xl text-accent">{x.year}</b>
              <p className="text-muted">{x.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link href={`/${lang}/quote`} className="btn">
          {t.home.ctaQuote} <Icon name="arrow" className="size-4" />
        </Link>
        <a className="btn-ghost" href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a>
      </div>
    </div>
  );
}
