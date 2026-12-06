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
    <div>
      <Link href={`/${lang}/products`} className="font-medium text-muted underline-offset-4 hover:text-accent hover:underline">← {t.products.back}</Link>
      <div className="mt-8 grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <BrowserFrame variant={i} className="h-fit" />

        <div className="grid content-start gap-7">
          <div>
            <h1 className="text-[clamp(2.4rem,5vw,3.8rem)]">{p.name[lang]}</h1>
            <p className="mt-4 text-lg text-muted">{p.desc[lang]}</p>
            <p className="mt-4 flex flex-wrap gap-2">
              {p.tech.map((x) => <span key={x} className="rounded-full border border-line bg-card px-3 py-1 text-sm font-medium">{x}</span>)}
            </p>
          </div>

          <div className="grid gap-4 border-y border-line py-5">
            {([["standard", p.standard], ["extended", p.extended]] as const).map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between gap-3">
                <span className="flex items-center gap-2">
                  <Icon name="check" className="size-4 text-success" /> {t.products[k]}
                </span>
                <b className="font-display text-2xl">{vnd(v)}</b>
              </div>
            ))}
            <Link href={`/${lang}/license`} className="text-sm font-medium text-accent underline underline-offset-4">{t.products.license}</Link>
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
