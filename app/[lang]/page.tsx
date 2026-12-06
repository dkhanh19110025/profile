import Link from "next/link";
import GlowCard from "@/components/GlowCard";
import HeroDeck from "@/components/HeroDeck";
import Icon, { type IconName } from "@/components/Icon";
import ProductCard from "@/components/ProductCard";
import Process from "@/components/Process";
import Reveal from "@/components/Reveal";
import { pageMeta } from "@/lib/seo";
import { products } from "@/lib/site";
import { load } from "./dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  const { lang } = await load(params);
  return pageMeta(lang, "");
}

const perkIcons: IconName[] = ["play", "box", "shield"];

// Tách tiêu đề thành từng từ để hiện lần lượt
function Words({ text, from = 0 }: { text: string; from?: number }) {
  return text.split(" ").map((w, i) => (
    <span key={i} className="word" style={{ "--i": from + i } as React.CSSProperties}>
      <span>{w}&nbsp;</span>
    </span>
  ));
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang, t } = await load(params);
  const h = t.home;
  const [first, ...rest] = products.slice(0, 3);
  const ticker = [...h.eyebrow.split(" · "), ...products[0].tech];

  return (
    <div className="grid gap-32">
      {/* Hero */}
      <section className="relative -mt-4 grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="aurora" aria-hidden="true">
          <i />
          <i />
        </div>
        <div className="grid gap-7">
          <h1 className="text-[clamp(2.6rem,6.4vw,5.4rem)] leading-[1.08]">
            <Words text={h.titleA} />
            <br />
            <Words text={h.titleB} from={h.titleA.split(" ").length} />
          </h1>
          <Reveal delay={500}>
            <p className="max-w-lg text-lg text-muted">{h.sub}</p>
          </Reveal>
          <Reveal delay={650} className="flex flex-wrap gap-3">
            <Link href={`/${lang}/quote`} className="btn">
              {h.ctaQuote} <Icon name="arrow" className="size-4" />
            </Link>
            <Link href={`/${lang}/products`} className="btn-ghost">{h.ctaProducts}</Link>
          </Reveal>
        </div>
        <HeroDeck />
      </section>

      {/* Dải chữ chạy ngang */}
      <div aria-hidden="true" className="bleed -my-12 overflow-hidden border-y border-line py-5 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="marquee gap-12 whitespace-nowrap font-display text-2xl font-semibold text-muted">
          {[0, 1].map((n) => (
            <div key={n} className="flex shrink-0 items-center gap-12 pr-12">
              {ticker.map((x) => (
                <span key={x} className="flex items-center gap-12">
                  {x}
                  <i className="size-1.5 rounded-full bg-accent" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Điểm mạnh */}
      <section>
        <ul className="grid gap-5 md:grid-cols-3">
          {h.perks.map((p, i) => (
            <li key={p.t}>
              <Reveal delay={i * 100} className="h-full">
                <GlowCard className="surface h-full p-7">
                  <span className="mb-6 grid size-12 place-items-center rounded-2xl bg-accent/12 text-accent">
                    <Icon name={perkIcons[i]} />
                  </span>
                  <h2 className="text-2xl">{p.t}</h2>
                  <p className="mt-2 text-muted">{p.d}</p>
                </GlowCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* Sản phẩm nổi bật */}
      <section>
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-[clamp(2rem,4.5vw,3.25rem)]">{h.featured}</h2>
          <Link href={`/${lang}/products`} className="flex items-center gap-1.5 font-semibold text-accent">
            {h.viewAll} <Icon name="arrow" className="size-4" />
          </Link>
        </Reveal>
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <Reveal className="h-full">
            <ProductCard lang={lang} p={first} index={0} details={h.details} large />
          </Reveal>
          <div className="grid gap-6">
            {rest.map((p, i) => (
              <Reveal key={p.slug} delay={(i + 1) * 120}>
                <ProductCard lang={lang} p={p} index={i + 1} details={h.details} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Process title={h.process} steps={h.steps} />

      {/* CTA cuối trang */}
      <Reveal>
        <section className="surface relative isolate overflow-hidden px-6 py-20 text-center sm:px-16">
          <div className="aurora !inset-0 !h-full opacity-70" aria-hidden="true">
            <i />
            <i />
          </div>
          <h2 className="mx-auto max-w-2xl text-[clamp(2rem,5vw,3.75rem)]">{h.ctaTitle}</h2>
          <p className="mx-auto mt-4 max-w-md text-lg text-muted">{h.ctaSub}</p>
          <Link href={`/${lang}/quote`} className="btn mt-9">
            {h.ctaQuote} <Icon name="arrow" className="size-4" />
          </Link>
        </section>
      </Reveal>
    </div>
  );
}
