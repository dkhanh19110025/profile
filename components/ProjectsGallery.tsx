"use client";

import { useEffect, useState } from "react";
import ProjectCard from "./ProjectCard";
import { serviceTypes, type Locale, type projects } from "@/lib/site";

type Item = (typeof projects)[number];

// Lọc phía trình duyệt: không đọc searchParams ở server để trang vẫn tĩnh (cacheComponents)
export default function ProjectsGallery({
  lang, items, labels, allLabel, sampleLabel, details,
}: { lang: Locale; items: Item[]; labels: Record<string, string>; allLabel: string; sampleLabel: string; details: string }) {
  const [type, setType] = useState("all");
  useEffect(() => {
    const q = new URLSearchParams(location.search).get("type");
    if (q && (serviceTypes as readonly string[]).includes(q)) setType(q);
  }, []);

  const tab = (k: string, text: string) => (
    <button
      key={k}
      type="button"
      onClick={() => setType(k)}
      aria-pressed={type === k}
      className={`cursor-pointer rounded-full border px-5 py-2 text-[15px] font-medium transition-colors ${type === k ? "border-accent bg-accent text-ink" : "border-line bg-card text-muted hover:text-text"}`}
    >
      {text}
    </button>
  );

  return (
    <>
      <div className="mb-10 flex flex-wrap gap-2">
        {tab("all", allLabel)}
        {serviceTypes.map((k) => tab(k, labels[k]))}
      </div>
      <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {items.filter((p) => type === "all" || p.type === type).map((p) => (
          <ProjectCard key={p.slug} lang={lang} p={p} typeLabel={labels[p.type]} sampleLabel={sampleLabel} details={details} />
        ))}
      </div>
    </>
  );
}
