import Link from "next/link";
import Icon from "@/components/Icon";
import PageHeader from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { load } from "../dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">) {
  const { lang, t } = await load(params);
  return pageMeta(lang, "/contact", t.contact.title);
}

export default async function Contact({ params }: PageProps<"/[lang]/contact">) {
  const { lang, t } = await load(params);
  const links = [
    ["Zalo", site.zalo],
    ["Email", `mailto:${site.email}`],
    ["Facebook", site.facebook],
    ["GitHub", site.github],
  ];
  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-start">
      <div>
        <PageHeader title={t.contact.title} sub={t.contact.sub} />
        <ul className="divide-y divide-line surface px-6">
          {links.map(([n, h]) => (
            <li key={n}>
              <a href={h} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between py-4 font-display text-2xl font-bold hover:text-accent">
                {n}
                <Icon name="arrow" className="size-5 transition-transform group-hover:translate-x-1" />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="surface p-8 lg:mt-32">
        <h2 className="text-3xl">{t.contact.quoteTitle}</h2>
        <p className="mt-3 text-muted">{t.contact.quoteSub}</p>
        <Link href={`/${lang}/quote`} className="btn mt-7">
          {t.nav.quote} <Icon name="arrow" className="size-4" />
        </Link>
      </div>
    </div>
  );
}
