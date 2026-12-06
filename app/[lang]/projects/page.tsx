import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";
import { load } from "../dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/projects">) {
  const { lang, t } = await load(params);
  return pageMeta(lang, "/projects", t.projects.title);
}

export default async function Projects({ params }: PageProps<"/[lang]/projects">) {
  const { lang, t } = await load(params);
  return (
    <>
      <PageHeader title={t.projects.title} />
      <div className="max-w-xl rounded-3xl border border-dashed border-line bg-card p-8">
        <p className="text-lg text-muted">{t.projects.empty}</p>
        <Link href={`/${lang}/quote`} className="btn mt-6">{t.nav.quote}</Link>
      </div>
    </>
  );
}
