import Link from "next/link";
import { load } from "../dictionaries";

export default async function Services({ params }: PageProps<"/[lang]/services">) {
  const { lang, t } = await load(params);
  return (
    <div className="rise">
      <h1 className="mb-6 text-3xl font-bold">{t.services.title}</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        {t.services.items.map((s) => (
          <div key={s.name} className="card p-5">
            <h2 className="font-semibold">{s.name}</h2>
            <p className="mt-1 text-sm text-muted">{s.desc}</p>
            <p className="mt-3 font-semibold">{s.price ? `${t.services.from} ${s.price}` : t.services.custom}</p>
          </div>
        ))}
      </div>
      <h2 className="mb-3 mt-12 text-xl font-bold">{t.home.process}</h2>
      <ol className="mb-8 flex flex-wrap gap-2 text-sm">
        {t.home.steps.map((s, i) => (
          <li key={s} className="card px-3 py-2"><span className="text-muted">{i + 1}.</span> {s}</li>
        ))}
      </ol>
      <Link href={`/${lang}/quote`} className="btn">{t.home.ctaQuote}</Link>
    </div>
  );
}
