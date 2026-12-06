import PageHeader from "@/components/PageHeader";
import ProjectsGallery from "@/components/ProjectsGallery";
import { pageMeta } from "@/lib/seo";
import { projects } from "@/lib/site";
import { load } from "../dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/projects">) {
  const { lang, t } = await load(params);
  return pageMeta(lang, "/projects", t.projects.title);
}

export default async function Projects({ params }: PageProps<"/[lang]/projects">) {
  const { lang, t } = await load(params);
  const labels = Object.fromEntries(t.services.items.map((i) => [i.id, i.name]));
  return (
    <>
      <PageHeader title={t.projects.title} sub={t.projects.sub} />
      <ProjectsGallery lang={lang} items={projects} labels={labels} allLabel={t.projects.filterAll} sampleLabel={t.projects.sample} details={t.home.details} />
    </>
  );
}
