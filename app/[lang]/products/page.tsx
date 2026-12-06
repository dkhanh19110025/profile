import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/ProductCard";
import { pageMeta } from "@/lib/seo";
import { products } from "@/lib/site";
import { load } from "../dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/products">) {
  const { lang, t } = await load(params);
  return pageMeta(lang, "/products", t.products.title);
}

export default async function Products({ params }: PageProps<"/[lang]/products">) {
  const { lang, t } = await load(params);
  return (
    <>
      <PageHeader title={t.products.title} sub={t.products.sub} />
      <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p, i) => (
          <ProductCard key={p.slug} lang={lang} p={p} index={i} details={t.home.details} />
        ))}
      </div>
    </>
  );
}
