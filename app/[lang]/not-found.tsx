import Link from "next/link";

export default function NotFound() {
  return (
    <div className="rise py-16 text-center">
      <h1 className="mb-4 text-3xl font-bold">404</h1>
      <p className="mb-6 text-muted">Không tìm thấy trang · Page not found</p>
      <Link href="/" className="btn">Home</Link>
    </div>
  );
}
