import { NextRequest, NextResponse } from "next/server";

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (/^\/(vi|en)(\/|$)/.test(pathname)) return;
  // Mặc định tiếng Việt; chỉ chọn tiếng Anh nếu trình duyệt ưu tiên en
  const lang = req.headers.get("accept-language")?.toLowerCase().startsWith("en") ? "en" : "vi";
  req.nextUrl.pathname = `/${lang}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(req.nextUrl);
}

export const config = {
  // bỏ qua _next, api và file tĩnh (có dấu chấm)
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
