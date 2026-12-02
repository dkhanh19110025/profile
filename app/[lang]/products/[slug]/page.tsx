import Link from "next/link";
import { notFound } from "next/navigation";
import BrowserFrame from "@/components/BrowserFrame";
import Icon from "@/components/Icon";
import { pageMeta } from "@/lib/seo";
import { locales, products, site, vnd } from "@/lib/site";
import { load } from "../../dictionaries";

export const generateStaticParams = () =>
  locales.flatMap((lang) => products.map((p) => ({ lang, slug: p.slug })));

export async function generateMetadata({ params }: PageProps<"/[lang]/products/[slug]">) {
  const { lang } = await load(params);
  const { slug } = await params;
  return pageMeta(lang, `/products/${slug}`, products.find((x) => x.slug === slug)?.name[lang]);
}

export default async function Product({ params }: PageProps<"/[lang]/products/[slug]">) {
  const { lang, t } = await load(params);
  const { slug } = await params;
  const i = products.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = products[i];

  return (
    <div className="rise">
      <Link href={`/${lang}/products`} className="text-sm text-muted hover:text-accent">← {t.products.back}</Link>
      <div className="mt-6 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="card p-5">
          <BrowserFrame hue={(i * 47 + 215) % 360} className="[&>div:last-child]:p-6 [&>div:last-child>div:first-child]:h-48" />
        </div>

        <div className="grid content-start gap-5">
          <div>
            <h1 className="text-4xl font-bold">{p.name[lang]}</h1>
            <p className="mt-3 text-muted">{p.desc[lang]}</p>
            <p className="mt-3 flex flex-wrap gap-2">
              {p.tech.map((x) => <span key={x} className="pill !py-1 before:hidden">{x}</span>)}
            </p>
          </div>

          <div className="card grid gap-3 p-5">
            {([["standard", p.standard], ["extended", p.extended]] as const).map(([k, v]) => (
              <div key={k} className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-muted">
                  <Icon name="check" className="size-4 text-success" /> {t.products[k]}
                </span>
                <b className="text-lg">{vnd(v)}</b>
              </div>
            ))}
            <Link href={`/${lang}/license`} className="text-sm text-accent underline">{t.products.license}</Link>
          </div>

          <div className="flex flex-wrap gap-3">
            <a href={p.demo} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <Icon name="play" className="size-4" /> {t.products.demo}
            </a>
            <a href={site.zalo} target="_blank" rel="noopener noreferrer" className="btn">{t.products.buy}</a>
          </div>
        </div>
      </div>
    </div>
  );
}
