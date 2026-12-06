export default function PageHeader({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="mb-12 max-w-3xl">
      <h1 className="text-[clamp(2.4rem,6vw,4.5rem)]">{title}</h1>
      {sub && <p className="mt-5 max-w-xl text-lg text-muted">{sub}</p>}
    </div>
  );
}
