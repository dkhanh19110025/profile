import Link from "next/link";
import { notFound } from "next/navigation";
import { locales, products, site, vnd } from "@/lib/site";
import { load } from "../../dictionaries";

export const generateStaticParams = () =>
  locales.flatMap((lang) => products.map((p) => ({ lang, slug: p.slug })));

export default async function Product({ params }: PageProps<"/[lang]/products/[slug]">) {
  const { lang, t } = await load(params);
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();

  return (
    <div className="rise max-w-2xl">
      <Link href={`/${lang}/products`} className="text-sm text-muted hover:text-accent">← {t.products.back}</Link>
      <h1 className="mb-2 mt-4 text-3xl font-bold">{p.name[lang]}</h1>
      <p className="text-muted">{p.desc[lang]}</p>
      <p className="mt-3 text-sm text-muted">{p.tech.join(" · ")}</p>

      <div className="card mt-6 grid gap-2 p-5">
        <p><span className="text-muted">{t.products.standard}:</span> <b>{vnd(p.standard)}</b></p>
        <p><span className="text-muted">{t.products.extended}:</span> <b>{vnd(p.extended)}</b></p>
        <Link href={`/${lang}/license`} className="text-sm text-accent underline">{t.products.license}</Link>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <a href={p.demo} target="_blank" rel="noopener noreferrer" className="btn-ghost">{t.products.demo}</a>
        <a href={site.zalo} target="_blank" rel="noopener noreferrer" className="btn">{t.products.buy}</a>
      </div>
    </div>
  );
}
