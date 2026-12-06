"use client";

import { useEffect, useState } from "react";

type T = {
  name: string; email: string; type: string; types: string[]; budget: string;
  message: string; send: string; ok: string; err: string;
};

export default function LeadForm({ t, kind }: { t: T; kind: "quote" | "contact" }) {
  const [msg, setMsg] = useState<{ text: string; ok: boolean } | null>(null);
  const [busy, setBusy] = useState(false);
  // ?type=landing|business|shop chọn sẵn loại website (đọc ở trình duyệt để trang vẫn tĩnh)
  const [type, setType] = useState(t.types[0]);
  useEffect(() => {
    const i = ["landing", "business", "shop"].indexOf(new URLSearchParams(location.search).get("type") ?? "");
    if (i >= 0) setType(t.types[i]);
  }, [t.types]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true);
    try {
      const body = { ...Object.fromEntries(new FormData(form)), kind };
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setMsg({ text: t.ok, ok: true });
    } catch {
      setMsg({ text: t.err, ok: false });
    } finally {
      setBusy(false);
    }
  }

  const field = (label: string, el: React.ReactNode) => (
    <label className="block text-[15px] font-semibold">
      {label}
      <div className="mt-2 font-normal">{el}</div>
    </label>
  );

  return (
    <form onSubmit={onSubmit} className="grid gap-5 surface p-6 sm:p-8">
      {field(t.name, <input name="name" required maxLength={100} autoComplete="name" className="input" />)}
      {field(t.email, <input name="email" type="email" required maxLength={200} autoComplete="email" className="input" />)}
      {kind === "quote" && (
        <div className="grid gap-5 sm:grid-cols-2">
          {field(t.type, (
            <select name="projectType" value={type} onChange={(e) => setType(e.target.value)} className="input">
              {t.types.map((x) => <option key={x}>{x}</option>)}
            </select>
          ))}
          {field(t.budget, <input name="budget" maxLength={100} className="input" />)}
        </div>
      )}
      {field(t.message, <textarea name="message" required rows={5} maxLength={3000} className="input" />)}
      {/* honeypot chống bot đơn giản */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <button className="btn" disabled={busy}>{t.send}</button>
      <p role="alert" aria-live="polite" className={`min-h-5 text-sm ${msg?.ok ? "text-success" : "text-danger"}`}>
        {msg?.text}
      </p>
    </form>
  );
}
