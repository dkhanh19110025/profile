import Link from "next/link";
import Icon, { type IconName } from "@/components/Icon";
import PageHeader from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";
import { load } from "../dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/services">) {
  const { lang, t } = await load(params);
  return pageMeta(lang, "/services", t.services.title);
}

const icons: IconName[] = ["layout", "globe", "cart"];

export default async function Services({ params }: PageProps<"/[lang]/services">) {
  const { lang, t } = await load(params);
  return (
    <>
      <PageHeader eyebrow={t.nav.services} title={t.services.title} sub={t.home.sub} />
      <div className="grid gap-5 sm:grid-cols-3">
        {t.services.items.map((s, i) => (
          <div key={s.name} className="card card-hover rise flex flex-col p-6" style={{ "--d": `${i * 80}ms` } as React.CSSProperties}>
            <span className="icon-box mb-5"><Icon name={icons[i]} /></span>
            <h2 className="text-xl font-semibold">{s.name}</h2>
            <p className="mt-2 text-muted">{s.desc}</p>
            <p className="mt-auto pt-6 text-lg font-bold">
              {s.price ? <><span className="text-sm font-medium text-muted">{t.services.from} </span>{s.price}</> : t.services.custom}
            </p>
          </div>
        ))}
      </div>

      <h2 className="mb-6 mt-20 text-3xl font-bold">{t.home.process}</h2>
      <ol className="grid gap-4 sm:grid-cols-5">
        {t.home.steps.map((s, i) => (
          <li key={s} className="card p-5">
            <span className="grad-text text-3xl font-extrabold">{String(i + 1).padStart(2, "0")}</span>
            <p className="mt-2 font-medium">{s}</p>
          </li>
        ))}
      </ol>
      <Link href={`/${lang}/quote`} className="btn mt-10">
        {t.home.ctaQuote} <Icon name="arrow" className="size-4" />
      </Link>
    </>
  );
}
