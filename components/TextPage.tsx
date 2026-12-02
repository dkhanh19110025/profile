import Icon from "./Icon";
import PageHeader from "./PageHeader";

// Trang chính sách: tiêu đề + danh sách điều khoản dạng thẻ
export default function TextPage({ title, items }: { title: string; items: string[] }) {
  return (
    <>
      <PageHeader title={title} />
      <ul className="card max-w-2xl divide-y divide-line">
        {items.map((x) => (
          <li key={x} className="flex gap-3 p-5 text-muted">
            <Icon name="check" className="mt-1 size-4 shrink-0 text-accent" />
            <span>{x}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
