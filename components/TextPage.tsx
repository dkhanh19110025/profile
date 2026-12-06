import Icon from "./Icon";
import PageHeader from "./PageHeader";

// Trang chính sách: tiêu đề + danh sách điều khoản ngăn bằng đường kẻ
export default function TextPage({ title, items }: { title: string; items: string[] }) {
  return (
    <>
      <PageHeader title={title} />
      <ul className="max-w-2xl divide-y divide-line surface px-6">
        {items.map((x) => (
          <li key={x} className="flex gap-4 py-5 text-lg">
            <Icon name="check" className="mt-1.5 size-5 shrink-0 text-accent" />
            <span>{x}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
