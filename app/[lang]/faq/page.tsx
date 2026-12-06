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
      <div className="max-w-2xl divide-y divide-line surface px-6">
        {t.faq.items.map((x) => (
          <details key={x.q} className="group py-5">
            <summary className="flex list-none items-center justify-between gap-4 font-display text-xl font-bold [&::-webkit-details-marker]:hidden">
              {x.q}
              <span aria-hidden="true" className="text-3xl leading-none text-accent transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 max-w-xl text-lg text-muted">{x.a}</p>
          </details>
        ))}
      </div>
    </>
  );
}
