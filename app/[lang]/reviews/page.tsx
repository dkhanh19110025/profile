import PageHeader from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";
import { load } from "../dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/reviews">) {
  const { lang, t } = await load(params);
  return pageMeta(lang, "/reviews", t.reviews.title);
}

export default async function Reviews({ params }: PageProps<"/[lang]/reviews">) {
  const { t } = await load(params);
  return (
    <>
      <PageHeader title={t.reviews.title} />
      <p className="card max-w-xl p-8 text-muted">{t.reviews.empty}</p>
    </>
  );
}
