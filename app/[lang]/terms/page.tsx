import TextPage from "@/components/TextPage";
import { pageMeta } from "@/lib/seo";
import { load } from "../dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/terms">) {
  const { lang, t } = await load(params);
  return pageMeta(lang, "/terms", t.terms.title);
}

export default async function Terms({ params }: PageProps<"/[lang]/terms">) {
  const { t } = await load(params);
  return <TextPage title={t.terms.title} items={t.terms.items} />;
}
