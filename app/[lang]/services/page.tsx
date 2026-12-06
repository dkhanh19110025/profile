import Link from "next/link";
import Icon from "@/components/Icon";
import PageHeader from "@/components/PageHeader";
import Process from "@/components/Process";
import { pageMeta } from "@/lib/seo";
import { load } from "../dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/services">) {
  const { lang, t } = await load(params);
  return pageMeta(lang, "/services", t.services.title);
}

export default async function Services({ params }: PageProps<"/[lang]/services">) {
  const { lang, t } = await load(params);
  return (
    <>
      <PageHeader title={t.services.title} sub={t.home.sub} />
      <ul className="divide-y divide-line surface px-6">
        {t.services.items.map((s) => (
          <li key={s.name} className="grid gap-3 py-8 md:grid-cols-[1.1fr_1.4fr_auto] md:items-baseline md:gap-10">
            <h2 className="text-3xl">{s.name}</h2>
            <p className="max-w-md text-lg text-muted">{s.desc}</p>
            <p className="font-display text-2xl font-bold">
              {s.price ? <><span className="text-base font-medium text-muted">{t.services.from} </span>{s.price}</> : t.services.custom}
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-24">
        <Process title={t.home.process} steps={t.home.steps} />
      </div>
      <Link href={`/${lang}/quote`} className="btn mt-14">
        {t.home.ctaQuote} <Icon name="arrow" className="size-4" />
      </Link>
    </>
  );
}
