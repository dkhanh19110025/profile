import { load } from "../dictionaries";

export default async function Refund({ params }: PageProps<"/[lang]/refund-support">) {
  const { t } = await load(params);
  return (
    <div className="rise max-w-2xl">
      <h1 className="mb-4 text-3xl font-bold">{t.refund.title}</h1>
      <ul className="list-disc space-y-2 pl-5 text-muted">
        {t.refund.items.map((x) => <li key={x}>{x}</li>)}
      </ul>
    </div>
  );
}
