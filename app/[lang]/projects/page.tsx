import { load } from "../dictionaries";

export default async function Projects({ params }: PageProps<"/[lang]/projects">) {
  const { t } = await load(params);
  return (
    <div className="rise">
      <h1 className="mb-4 text-3xl font-bold">{t.projects.title}</h1>
      <p className="text-muted">{t.projects.empty}</p>
    </div>
  );
}
