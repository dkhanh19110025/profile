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
      <PageHeader title={t.about.title} />
      <p className="max-w-3xl font-display text-[clamp(1.6rem,3.2vw,2.4rem)] font-semibold leading-snug tracking-tight">{t.about.body}</p>
      <a className="btn-ghost mt-10" href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a>
    </>
  );
}
