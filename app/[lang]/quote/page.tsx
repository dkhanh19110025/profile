import LeadForm from "@/components/LeadForm";
import { load } from "../dictionaries";

export default async function Quote({ params }: PageProps<"/[lang]/quote">) {
  const { t } = await load(params);
  return (
    <div className="rise max-w-xl">
      <h1 className="mb-2 text-3xl font-bold">{t.quote.title}</h1>
      <p className="mb-6 text-muted">{t.quote.sub}</p>
      <LeadForm t={t.form} kind="quote" />
    </div>
  );
}
