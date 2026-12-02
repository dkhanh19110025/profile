import { load } from "../dictionaries";

export default async function License({ params }: PageProps<"/[lang]/license">) {
  const { t } = await load(params);
  return (
    <div className="rise max-w-2xl">
      <h1 className="mb-4 text-3xl font-bold">{t.license.title}</h1>
      <ul className="list-disc space-y-2 pl-5 text-muted">
        {t.license.items.map((x) => <li key={x}>{x}</li>)}
      </ul>
    </div>
  );
}
