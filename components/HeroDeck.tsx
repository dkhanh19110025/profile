"use client";

import { useRef } from "react";
import BrowserFrame from "./BrowserFrame";

// Ba mẫu website ở hero: mỗi lớp lệch theo vị trí chuột với độ sâu khác nhau (chỉ transform)
const layers = [
  { v: 0, pos: "left-0 top-0 w-[72%]", k: "-14px", d: 150 },
  { v: 1, pos: "right-0 top-[26%] w-[64%]", k: "20px", d: 350 },
  { v: 2, pos: "left-[10%] top-[62%] w-[56%]", k: "-28px", d: 550 },
];

export default function HeroDeck() {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--px", String(((e.clientX - r.left) / r.width - 0.5).toFixed(3)));
    el.style.setProperty("--py", String(((e.clientY - r.top) / r.height - 0.5).toFixed(3)));
  };
  const leave = () => {
    ref.current?.style.setProperty("--px", "0");
    ref.current?.style.setProperty("--py", "0");
  };
  return (
    <div ref={ref} onPointerMove={move} onPointerLeave={leave} aria-hidden="true" className="deck relative mb-10 aspect-[5/4] sm:mb-16">
      {layers.map((l) => (
        <div key={l.v} className={`deck-layer absolute ${l.pos}`} style={{ "--k": l.k } as React.CSSProperties}>
          <div className="deck-card" style={{ "--d": `${l.d}ms` } as React.CSSProperties}>
            <BrowserFrame variant={l.v} />
          </div>
        </div>
      ))}
    </div>
  );
}
