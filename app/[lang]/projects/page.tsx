import PageHeader from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";
import { load } from "../dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/projects">) {
  const { lang, t } = await load(params);
  return pageMeta(lang, "/projects", t.projects.title);
}

export default async function Projects({ params }: PageProps<"/[lang]/projects">) {
  const { t } = await load(params);
  return (
    <>
      <PageHeader eyebrow={t.nav.projects} title={t.projects.title} />
      <p className="card max-w-xl p-8 text-muted">{t.projects.empty}</p>
    </>
  );
}
