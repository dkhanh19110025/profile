import { site } from "@/lib/site";
import { load } from "../dictionaries";

export default async function About({ params }: PageProps<"/[lang]/about">) {
  const { t } = await load(params);
  return (
    <div className="rise max-w-2xl">
      <h1 className="mb-4 text-3xl font-bold">{t.about.title}</h1>
      <p className="text-muted">{t.about.body}</p>
      <p className="mt-4 text-sm">
        <a className="text-accent underline" href={site.github}>GitHub</a>
      </p>
    </div>
  );
}
