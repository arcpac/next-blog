import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { decrypt } from "@/lib/session";

const publicRoutes = ["/login", "/register", "/dashboard"];

export default async function proxy(req: NextRequest) {
  const path = req.nextUrl.pathname;
  const token = req.cookies.get("session")?.value;
  const session = token ? await decrypt(token) : null;
  const needAuthPath = !publicRoutes.includes(path) && !session?.userId;

  if (needAuthPath) {
    const loginUrl = new URL("/login", req.nextUrl);
    loginUrl.searchParams.set("from", path);
    return NextResponse.redirect(loginUrl);
  }
  const isPublicRoute = publicRoutes.includes(path);
  if (!isPublicRoute && !session?.userId) {
    return NextResponse.redirect(new URL("/login", req.nextUrl));
  }

  if (
    publicRoutes.includes(path) &&
    session?.userId &&
    (path === "/login" || path === "/register")
  ) {
    return NextResponse.redirect(new URL("/blogs", req.nextUrl));
  }
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|.*\\.png$).*)"],
};
