import Link from "next/link";
import FaqList from "@/components/FaqList";
import Icon from "@/components/Icon";
import PageHeader from "@/components/PageHeader";
import Process from "@/components/Process";
import { pageMeta } from "@/lib/seo";
import { servicePrice, vnd } from "@/lib/site";
import { load } from "../dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/services">) {
  const { lang, t } = await load(params);
  return pageMeta(lang, "/services", t.services.title);
}

export default async function Services({ params }: PageProps<"/[lang]/services">) {
  const { lang, t } = await load(params);
  const s = t.services;
  return (
    <div className="grid gap-24">
      <div>
        <PageHeader title={s.title} sub={s.sub} />
        <ul className="grid gap-6 lg:grid-cols-3">
          {s.items.map((it, i) => {
            const price = servicePrice[it.id as keyof typeof servicePrice];
            const popular = i === 1;
            return (
              <li key={it.id} id={it.id} className={`surface relative flex flex-col p-7 ${popular ? "!border-accent" : ""}`}>
                {popular && (
                  <span className="absolute -top-3 left-7 rounded-full bg-accent px-3 py-1 text-xs font-bold text-ink">{s.popular}</span>
                )}
                <h2 className="text-2xl">{it.name}</h2>
                <p className="mt-2 text-muted">{it.desc}</p>
                <p className="mt-6 font-display text-3xl font-bold">
                  {price ? <><span className="text-base font-medium text-muted">{s.from} </span>{vnd(price)}</> : s.custom}
                </p>
                <dl className="mt-6 grid gap-3 border-t border-line pt-6 text-[15px]">
                  <div><dt className="font-semibold">{s.fitsLabel}</dt><dd className="text-muted">{it.fits}</dd></div>
                  <div><dt className="font-semibold">{s.timeLabel}</dt><dd className="text-muted">{it.time}</dd></div>
                </dl>
                <p className="mt-6 font-semibold">{s.includesLabel}</p>
                <ul className="mt-3 grid gap-2 text-[15px]">
                  {it.includes.map((x) => (
                    <li key={x} className="flex items-start gap-2">
                      <Icon name="check" className="mt-1 size-4 shrink-0 text-success" /> {x}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 grid gap-3 pt-2 lg:mt-auto">
                  <Link href={`/${lang}/quote?type=${it.id}`} className={popular ? "btn" : "btn-ghost"}>
                    {s.pick} <Icon name="arrow" className="size-4" />
                  </Link>
                  <Link href={`/${lang}/projects?type=${it.id}`} className="text-center text-sm font-semibold text-accent">
                    {s.seeProjects}
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <section>
        <h2 className="mb-8 text-[clamp(2rem,4.5vw,3.25rem)]">{s.compareTitle}</h2>
        <div className="surface overflow-x-auto">
          <table className="w-full min-w-[34rem] text-left">
            <thead>
              <tr className="border-b border-line">
                <th className="p-4" />
                {s.items.map((it) => <th key={it.id} className="p-4 font-display text-lg">{it.name}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {s.compareRows.map((r) => (
                <tr key={r.label}>
                  <th scope="row" className="p-4 font-semibold">{r.label}</th>
                  {r.v.map((c, i) => <td key={i} className="p-4 text-muted">{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Process title={t.home.process} steps={t.home.steps} />

      <section>
        <h2 className="mb-8 text-[clamp(2rem,4.5vw,3.25rem)]">{s.faqTitle}</h2>
        <FaqList items={s.faq} />
        <Link href={`/${lang}/quote`} className="btn mt-12">
          {t.home.ctaQuote} <Icon name="arrow" className="size-4" />
        </Link>
      </section>
    </div>
  );
}
