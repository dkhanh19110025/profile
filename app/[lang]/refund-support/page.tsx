import TextPage from "@/components/TextPage";
import { pageMeta } from "@/lib/seo";
import { load } from "../dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/refund-support">) {
  const { lang, t } = await load(params);
  return pageMeta(lang, "/refund-support", t.refund.title);
}

export default async function Refund({ params }: PageProps<"/[lang]/refund-support">) {
  const { t } = await load(params);
  return <TextPage title={t.refund.title} items={t.refund.items} />;
}
