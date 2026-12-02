import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const generateStaticParams = () => [{ lang: "vi" }, { lang: "en" }];

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column",
          justifyContent: "center", padding: 80, color: "#fff",
          background: "linear-gradient(135deg,#3b82f6,#06b6d4)",
        }}
      >
        <div style={{ fontSize: 96, fontWeight: 700 }}>Khanh Dev</div>
        <div style={{ fontSize: 44, marginTop: 16 }}>
          {lang === "en" ? "Websites, templates and source code" : "Làm web, template và source code"}
        </div>
      </div>
    ),
    size,
  );
}
