// Mẫu website thu nhỏ dựng bằng CSS. Mỗi variant có bảng màu, font và bố cục riêng, nên trông như sản phẩm thật.
type Spec = {
  layout: "hero" | "shop" | "dash";
  bg: string;
  fg: string;
  accent: string;
  word: string;
  font: string;
  url: string;
};

const serif = "Georgia, 'Times New Roman', serif";
const sans = "var(--font-bricolage), system-ui, sans-serif";
const mono = "ui-monospace, 'Cascadia Code', Consolas, monospace";

const specs: Spec[] = [
  { layout: "hero", bg: "#FFC531", fg: "#1A1405", accent: "#2A35F2", word: "Atelier", font: serif, url: "atelier.studio" },
  { layout: "shop", bg: "#14161F", fg: "#F3F4F8", accent: "#FF6B4A", word: "Noodle", font: sans, url: "noodle.shop" },
  { layout: "dash", bg: "#FFFFFF", fg: "#12131C", accent: "#2A35F2", word: "Ledger", font: mono, url: "ledger.app" },
  { layout: "hero", bg: "#1F6B52", fg: "#EAF7F0", accent: "#F5D547", word: "Fern", font: serif, url: "fern.garden" },
  { layout: "shop", bg: "#EBDDFF", fg: "#2B1A55", accent: "#7A3CFF", word: "Orbit", font: sans, url: "orbit.store" },
  { layout: "dash", bg: "#0F2A44", fg: "#E8F1FA", accent: "#4FD1C5", word: "Tide", font: mono, url: "tide.app" },
];

export default function BrowserFrame({ variant = 0, className = "" }: { variant?: number; className?: string }) {
  const s = specs[variant % specs.length];
  const soft = `color-mix(in srgb, ${s.fg} 22%, transparent)`;
  return (
    <div
      aria-hidden="true"
      className={`overflow-hidden rounded-2xl border border-line bg-card shadow-[0_30px_60px_-24px_rgba(20,24,80,0.45)] [container-type:inline-size] ${className}`}
    >
      <div className="flex items-center gap-1.5 bg-card2 px-3 py-2">
        <i className="size-2 rounded-full bg-line" />
        <i className="size-2 rounded-full bg-line" />
        <i className="size-2 rounded-full bg-line" />
        <span className="ml-2 truncate rounded bg-card px-2 py-0.5 text-[10px] leading-none text-muted">{s.url}</span>
      </div>

      <div className="relative aspect-[16/10] overflow-hidden" style={{ background: s.bg, color: s.fg, fontFamily: s.font }}>
        <div className="flex items-center justify-between px-[5cqw] pt-[4cqw]" style={{ fontSize: "3.4cqw" }}>
          <b style={{ fontWeight: 800 }}>{s.word}</b>
          <span className="flex gap-[3cqw] opacity-70">
            <i className="h-[0.9cqw] w-[6cqw] rounded-full" style={{ background: s.fg }} />
            <i className="h-[0.9cqw] w-[6cqw] rounded-full" style={{ background: s.fg }} />
            <i className="h-[0.9cqw] w-[6cqw] rounded-full" style={{ background: s.fg }} />
          </span>
        </div>

        {s.layout === "hero" && (
          <>
            <p className="absolute left-[5cqw] top-[16cqw] w-[60cqw] leading-[1.02]" style={{ fontSize: "11cqw", fontWeight: 700, letterSpacing: "-0.03em" }}>
              {s.word === "Fern" ? "Grow slow." : "Made by hand."}
            </p>
            <i className="absolute left-[5cqw] top-[48cqw] h-[6cqw] w-[20cqw] rounded-full" style={{ background: s.accent }} />
            <i className="absolute -right-[8cqw] top-[14cqw] size-[46cqw] rounded-full" style={{ background: s.accent }} />
            <i className="absolute right-[12cqw] top-[32cqw] size-[18cqw] rounded-full" style={{ background: s.fg, opacity: 0.9 }} />
          </>
        )}

        {s.layout === "shop" && (
          <div className="absolute inset-x-[5cqw] top-[15cqw] grid grid-cols-3 gap-[3cqw]">
            {[0, 1, 2].map((n) => (
              <div key={n}>
                <i
                  className="block aspect-square rounded-[1.5cqw]"
                  style={{ background: n === 1 ? s.accent : soft }}
                />
                <i className="mt-[2cqw] block h-[1.4cqw] w-[70%] rounded-full" style={{ background: s.fg, opacity: 0.8 }} />
                <i className="mt-[1.4cqw] block h-[1.4cqw] w-[35%] rounded-full" style={{ background: s.accent }} />
              </div>
            ))}
          </div>
        )}

        {s.layout === "dash" && (
          <div className="absolute inset-x-[5cqw] top-[15cqw] grid grid-cols-[1fr_1.6fr] gap-[3cqw]">
            <div className="grid content-start gap-[2.5cqw]">
              <i className="block h-[16cqw] rounded-[1.5cqw]" style={{ background: s.accent }} />
              <i className="block h-[12cqw] rounded-[1.5cqw]" style={{ background: soft }} />
            </div>
            <div className="flex items-end gap-[2cqw] rounded-[1.5cqw] p-[3cqw]" style={{ background: soft, height: "33cqw" }}>
              {[40, 65, 50, 85, 60, 95].map((h, n) => (
                <i key={n} className="block flex-1 rounded-t-[1cqw]" style={{ height: `${h}%`, background: n === 5 ? s.accent : s.fg, opacity: n === 5 ? 1 : 0.75 }} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
