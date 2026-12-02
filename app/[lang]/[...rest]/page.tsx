import { notFound } from "next/navigation";

// Mọi đường dẫn không khớp trang nào trong /vi, /en sẽ hiện trang 404 có layout
export const generateStaticParams = () => [{ rest: ["404"] }];
export default function CatchAll() {
  notFound();
}
