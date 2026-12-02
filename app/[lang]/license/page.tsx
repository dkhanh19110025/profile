import TextPage from "@/components/TextPage";
import { pageMeta } from "@/lib/seo";
import { load } from "../dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/license">) {
  const { lang, t } = await load(params);
  return pageMeta(lang, "/license", t.license.title);
}

export default async function License({ params }: PageProps<"/[lang]/license">) {
  const { t } = await load(params);
  return <TextPage title={t.license.title} items={t.license.items} />;
}
