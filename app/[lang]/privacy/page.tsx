import TextPage from "@/components/TextPage";
import { pageMeta } from "@/lib/seo";
import { load } from "../dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">) {
  const { lang, t } = await load(params);
  return pageMeta(lang, "/privacy", t.privacy.title);
}

export default async function Privacy({ params }: PageProps<"/[lang]/privacy">) {
  const { t } = await load(params);
  return <TextPage title={t.privacy.title} items={t.privacy.items} />;
}
