export default function PageHeader({ eyebrow, title, sub }: { eyebrow?: string; title: string; sub?: string }) {
  return (
    <div className="rise mb-10 max-w-2xl">
      {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
      <h1 className="text-4xl font-bold sm:text-5xl">{title}</h1>
      {sub && <p className="mt-4 text-lg text-muted">{sub}</p>}
    </div>
  );
}
