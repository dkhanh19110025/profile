import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";
import { load } from "../dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/reviews">) {
  const { lang, t } = await load(params);
  return pageMeta(lang, "/reviews", t.reviews.title);
}

export default async function Reviews({ params }: PageProps<"/[lang]/reviews">) {
  const { lang, t } = await load(params);
  return (
    <>
      <PageHeader title={t.reviews.title} />
      <div className="max-w-xl rounded-3xl border border-dashed border-line bg-card p-8">
        <p className="text-lg text-muted">{t.reviews.empty}</p>
        <Link href={`/${lang}/products`} className="btn mt-6">{t.home.ctaProducts}</Link>
      </div>
    </>
  );
}
