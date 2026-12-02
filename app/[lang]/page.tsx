import Link from "next/link";
import BrowserFrame from "@/components/BrowserFrame";
import Icon, { type IconName } from "@/components/Icon";
import ProductCard from "@/components/ProductCard";
import { pageMeta } from "@/lib/seo";
import { products } from "@/lib/site";
import { load } from "./dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  const { lang } = await load(params);
  return pageMeta(lang, "");
}

const perkIcons: IconName[] = ["play", "box", "shield"];

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang, t } = await load(params);
  const h = t.home;
  return (
    <div className="grid gap-24">
      {/* Hero */}
      <section className="grid items-center gap-12 pt-6 lg:grid-cols-[1.1fr_0.9fr] lg:pt-12">
        <div className="rise grid gap-6">
          <span className="pill w-fit">{h.eyebrow}</span>
          <h1 className="text-5xl font-bold leading-[1.05] sm:text-6xl">
            {h.titleA} <span className="grad-text">{h.titleB}</span>
          </h1>
          <p className="max-w-xl text-lg text-muted">{h.sub}</p>
          <div className="flex flex-wrap gap-3">
            <Link href={`/${lang}/quote`} className="btn">
              {h.ctaQuote} <Icon name="arrow" className="size-4" />
            </Link>
            <Link href={`/${lang}/products`} className="btn-ghost">{h.ctaProducts}</Link>
          </div>
        </div>

        <div aria-hidden="true" className="rise relative hidden lg:block" style={{ "--d": "150ms" } as React.CSSProperties}>
          <div className="card p-4">
            <BrowserFrame hue={225} className="scale-100" />
            <div className="mt-3 grid grid-cols-2 gap-3">
              <BrowserFrame hue={170} />
              <BrowserFrame hue={290} />
            </div>
          </div>
        </div>
      </section>

      {/* Điểm mạnh */}
      <section>
        <p className="eyebrow mb-2">{h.perksTitle}</p>
        <div className="grid gap-4 sm:grid-cols-3">
          {h.perks.map((p, i) => (
            <div key={p.t} className="card rise p-6" style={{ "--d": `${i * 80}ms` } as React.CSSProperties}>
              <span className="icon-box mb-4"><Icon name={perkIcons[i]} /></span>
              <h2 className="text-lg font-semibold">{p.t}</h2>
              <p className="mt-1 text-muted">{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sản phẩm nổi bật */}
      <section>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl font-bold sm:text-4xl">{h.featured}</h2>
          <Link href={`/${lang}/products`} className="flex items-center gap-1 text-sm font-semibold text-accent">
            {h.viewAll} <Icon name="arrow" className="size-4" />
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.slice(0, 3).map((p, i) => (
            <ProductCard key={p.slug} lang={lang} p={p} index={i} details={h.details} />
          ))}
        </div>
      </section>

      {/* Quy trình */}
      <section>
        <h2 className="mb-8 text-3xl font-bold sm:text-4xl">{h.process}</h2>
        <ol className="grid gap-4 sm:grid-cols-5">
          {h.steps.map((s, i) => (
            <li key={s} className="card p-5">
              <span className="grad-text text-3xl font-extrabold">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-2 font-medium">{s}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* CTA cuối trang */}
      <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-accent to-[var(--grad-end)] p-10 text-center text-ink sm:p-16">
        <h2 className="mx-auto max-w-xl text-3xl font-bold sm:text-4xl">{h.ctaTitle}</h2>
        <p className="mx-auto mt-3 max-w-md opacity-90">{h.ctaSub}</p>
        <Link href={`/${lang}/quote`} className="mt-8 inline-flex items-center gap-2 rounded-full bg-card px-6 py-3 font-semibold text-text shadow-lg transition-transform hover:-translate-y-0.5">
          {h.ctaQuote} <Icon name="arrow" className="size-4" />
        </Link>
      </section>
    </div>
  );
}
