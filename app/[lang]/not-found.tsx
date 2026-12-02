import Link from "next/link";

export default function NotFound() {
  return (
    <div className="rise py-20 text-center">
      <p className="grad-text text-8xl font-extrabold">404</p>
      <p className="mb-8 mt-4 text-muted">Không tìm thấy trang · Page not found</p>
      <Link href="/" className="btn">Home</Link>
    </div>
  );
}
