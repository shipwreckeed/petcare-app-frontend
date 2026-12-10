import { NextResponse, type NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  if (!req.cookies.get("token")) return NextResponse.redirect(new URL("/login", req.url));
  return NextResponse.next();
}

export const config = {
  matcher: ["/inicio/:path*", "/resultados/:path*", "/proveedor/:path*", "/mis-solicitudes/:path*", "/panel-proveedor/:path*"],
};