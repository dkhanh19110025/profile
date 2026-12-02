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
      <div className="grid max-w-2xl gap-3">
        {t.faq.items.map((x) => (
          <details key={x.q} className="card group p-5">
            <summary className="flex list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
              {x.q}
              <span aria-hidden="true" className="text-xl text-accent transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 text-muted">{x.a}</p>
          </details>
        ))}
      </div>
    </>
  );
}
