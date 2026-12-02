import Link from "next/link";
import { products, vnd } from "@/lib/site";
import { load } from "../dictionaries";

export default async function Products({ params }: PageProps<"/[lang]/products">) {
  const { lang, t } = await load(params);
  return (
    <div className="rise">
      <h1 className="mb-6 text-3xl font-bold">{t.products.title}</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <Link key={p.slug} href={`/${lang}/products/${p.slug}`} className="card p-5 transition-transform hover:-translate-y-0.5">
            <h2 className="font-semibold">{p.name[lang]}</h2>
            <p className="mt-1 text-sm text-muted">{p.desc[lang]}</p>
            <p className="mt-3 font-semibold">{vnd(p.standard)}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
