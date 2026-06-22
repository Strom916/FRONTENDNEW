import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

const SECRET = () => new TextEncoder().encode(process.env.JWT_SECRET!);
const PROTECTED = ["/chat"];
const COOKIE = "strom_session";

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (!PROTECTED.some(p => pathname.startsWith(p))) return NextResponse.next();

  const token = req.cookies.get(COOKIE)?.value;
  if (!token) return NextResponse.redirect(new URL("/login", req.url));

  try {
    await jwtVerify(token, SECRET());
    return NextResponse.next();
  } catch {
    return NextResponse.redirect(new URL("/login", req.url));
  }
}

export const config = { matcher: ["/chat/:path*"] };
