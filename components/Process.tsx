import Reveal from "./Reveal";

// Các bước làm việc: đây là một chuỗi thật nên đánh số. Đường nối tự đầy dần khi cuộn tới.
export default function Process({ title, steps }: { title: string; steps: string[] }) {
  return (
    <section>
      <Reveal>
        <h2 className="mb-14 text-[clamp(2rem,4.5vw,3.25rem)]">{title}</h2>
      </Reveal>
      <ol className="relative grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-5">
        <span aria-hidden="true" className="absolute left-0 right-0 top-[19px] hidden h-px bg-line md:block">
          <span className="progress-fill absolute inset-0 bg-accent" />
        </span>
        {steps.map((s, i) => (
          <li key={s} className="relative">
            <Reveal delay={i * 90}>
              <span className="relative grid size-10 place-items-center rounded-full border border-line bg-card font-display text-lg font-bold text-accent shadow-[var(--shadow)]">
                {i + 1}
              </span>
              <p className="mt-4 text-lg font-semibold leading-snug">{s}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
