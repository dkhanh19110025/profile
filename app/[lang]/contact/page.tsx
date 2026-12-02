import LeadForm from "@/components/LeadForm";
import { site } from "@/lib/site";
import { load } from "../dictionaries";

export default async function Contact({ params }: PageProps<"/[lang]/contact">) {
  const { t } = await load(params);
  const links = [
    ["Zalo", site.zalo],
    ["Email", `mailto:${site.email}`],
    ["Facebook", site.facebook],
    ["GitHub", site.github],
  ];
  return (
    <div className="rise max-w-xl">
      <h1 className="mb-2 text-3xl font-bold">{t.contact.title}</h1>
      <p className="mb-4 text-muted">{t.contact.sub}</p>
      <ul className="mb-6 flex flex-wrap gap-4 text-accent underline">
        {links.map(([n, h]) => (
          <li key={n}><a href={h} target="_blank" rel="noopener noreferrer">{n}</a></li>
        ))}
      </ul>
      <LeadForm t={t.form} kind="contact" />
    </div>
  );
}
