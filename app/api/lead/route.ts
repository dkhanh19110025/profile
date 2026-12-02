import { z } from "zod";
import { pool } from "@/lib/db";

const schema = z.object({
  kind: z.enum(["quote", "contact"]),
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(200),
  message: z.string().trim().min(1).max(3000),
  projectType: z.string().max(100).optional(),
  budget: z.string().max(100).optional(),
  website: z.string().max(0).optional(), // honeypot: phải rỗng
});

async function notify(d: z.infer<typeof schema>) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_TO_EMAIL;
  if (!key || !to) return console.warn("[lead] thiếu RESEND_API_KEY hoặc LEAD_TO_EMAIL, bỏ qua email");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "content-type": "application/json" },
    body: JSON.stringify({
      from: process.env.LEAD_FROM_EMAIL ?? "onboarding@resend.dev",
      to,
      reply_to: d.email,
      subject: `[${d.kind}] ${d.name}`,
      // text thuần để dữ liệu khách nhập không chèn được HTML
      text: [
        `Tên: ${d.name}`,
        `Email: ${d.email}`,
        ...(d.projectType ? [`Loại: ${d.projectType}`] : []),
        ...(d.budget ? [`Ngân sách: ${d.budget}`] : []),
        "",
        d.message,
      ].join("\n"),
    }),
  });
  if (!res.ok) console.error("[lead] Resend lỗi", res.status, await res.text());
}

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ ok: false }, { status: 400 });
  const d = parsed.data;

  try {
    await pool.query(
      "insert into leads (kind, name, email, message, project_type, budget) values ($1,$2,$3,$4,$5,$6)",
      [d.kind, d.name, d.email, d.message, d.projectType ?? null, d.budget ?? null],
    );
  } catch (e) {
    console.error("[lead] lưu DB lỗi", e);
    return Response.json({ ok: false }, { status: 500 });
  }

  // Lead đã lưu rồi: lỗi email không làm hỏng yêu cầu của khách
  await notify(d).catch((e) => console.error("[lead] gửi email lỗi", e));
  return Response.json({ ok: true });
}
