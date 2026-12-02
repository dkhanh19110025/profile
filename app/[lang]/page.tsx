import Link from "next/link";
import { products } from "@/lib/site";
import { load } from "./dictionaries";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang, t } = await load(params);
  return (
    <div className="rise grid gap-16">
      <section className="grid gap-5 py-8">
        <h1 className="max-w-2xl text-4xl font-bold tracking-tight">{t.home.title}</h1>
        <p className="max-w-xl text-muted">{t.home.sub}</p>
        <div className="flex flex-wrap gap-3">
          <Link href={`/${lang}/quote`} className="btn">{t.home.ctaQuote}</Link>
          <Link href={`/${lang}/products`} className="btn-ghost">{t.home.ctaProducts}</Link>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-bold">{t.home.featured}</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {products.slice(0, 3).map((p) => (
            <Link key={p.slug} href={`/${lang}/products/${p.slug}`} className="card p-5 hover:-translate-y-0.5 transition-transform">
              <h3 className="font-semibold">{p.name[lang]}</h3>
              <p className="mt-1 text-sm text-muted">{p.desc[lang]}</p>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-bold">{t.home.process}</h2>
        <ol className="grid gap-3 sm:grid-cols-5">
          {t.home.steps.map((s, i) => (
            <li key={s} className="card p-4 text-sm">
              <span className="text-muted">{i + 1}.</span> {s}
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
