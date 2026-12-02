import LeadForm from "@/components/LeadForm";
import PageHeader from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";
import { load } from "../dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/quote">) {
  const { lang, t } = await load(params);
  return pageMeta(lang, "/quote", t.quote.title);
}

export default async function Quote({ params }: PageProps<"/[lang]/quote">) {
  const { t } = await load(params);
  return (
    <div className="max-w-xl">
      <PageHeader eyebrow={t.nav.quote} title={t.quote.title} sub={t.quote.sub} />
      <LeadForm t={t.form} kind="quote" />
    </div>
  );
}
