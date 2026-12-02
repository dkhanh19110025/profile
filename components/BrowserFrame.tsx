// Khung trình duyệt minh họa bằng CSS (không cần ảnh). hue khác nhau cho mỗi sản phẩm.
export default function BrowserFrame({ hue = 220, className = "" }: { hue?: number; className?: string }) {
  const c1 = `hsl(${hue} 85% 60%)`;
  const c2 = `hsl(${(hue + 40) % 360} 85% 55%)`;
  return (
    <div aria-hidden="true" className={`overflow-hidden rounded-2xl border border-line bg-card2 ${className}`}>
      <div className="flex gap-1.5 border-b border-line px-3 py-2">
        <i className="size-2 rounded-full bg-line" />
        <i className="size-2 rounded-full bg-line" />
        <i className="size-2 rounded-full bg-line" />
      </div>
      <div className="grid gap-2 p-3">
        <div className="h-16 rounded-xl" style={{ background: `linear-gradient(135deg, ${c1}, ${c2})`, opacity: 0.85 }} />
        <div className="h-2 w-2/3 rounded bg-line" />
        <div className="h-2 w-1/2 rounded bg-line" />
        <div className="grid grid-cols-3 gap-2">
          <div className="h-8 rounded bg-line" />
          <div className="h-8 rounded bg-line" />
          <div className="h-8 rounded bg-line" />
        </div>
      </div>
    </div>
  );
}
