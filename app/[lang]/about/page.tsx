import PageHeader from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { load } from "../dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">) {
  const { lang, t } = await load(params);
  return pageMeta(lang, "/about", t.about.title);
}

export default async function About({ params }: PageProps<"/[lang]/about">) {
  const { t } = await load(params);
  return (
    <>
      <PageHeader eyebrow={t.nav.about} title={t.about.title} />
      <div className="card max-w-2xl p-8">
        <p className="text-lg text-muted">{t.about.body}</p>
        <a className="btn-ghost mt-6" href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a>
      </div>
    </>
  );
}
