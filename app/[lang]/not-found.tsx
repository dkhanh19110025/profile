import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-16">
      <p className="font-display text-[clamp(6rem,22vw,16rem)] font-extrabold leading-none tracking-[-0.06em] text-accent">404</p>
      <p className="mb-8 mt-4 text-lg text-muted">Không tìm thấy trang. Page not found.</p>
      <Link href="/" className="btn">Home</Link>
    </div>
  );
}
