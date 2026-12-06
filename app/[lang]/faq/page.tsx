import FaqList from "@/components/FaqList";
import PageHeader from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";
import { load } from "../dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/faq">) {
  const { lang, t } = await load(params);
  return pageMeta(lang, "/faq", t.faq.title);
}

export default async function Faq({ params }: PageProps<"/[lang]/faq">) {
  const { t } = await load(params);
  return (
    <>
      <PageHeader title={t.faq.title} />
      <FaqList items={t.faq.items} />
    </>
  );
}
