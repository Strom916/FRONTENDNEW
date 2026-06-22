import { NextRequest, NextResponse } from "next/server";
import { query } from "@/lib/db";
import { verifyPassword, createSession } from "@/lib/auth";
import { SignJWT } from "jose";

interface UserRow { id: number; username: string; password_hash: string }

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();
    if (!email || !password)
      return NextResponse.json({ error: "Email and password required." }, { status: 400 });

    const rows = await query<UserRow[]>(
      "SELECT id, username, password_hash FROM users WHERE email = ? LIMIT 1",
      [email]
    );
    if (!rows.length)
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });

    const user = rows[0];
    const valid = await verifyPassword(password, user.password_hash);
    if (!valid)
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });

    const token = await new SignJWT({
  sub: String(user.id),
  username: user.username,
})
  .setProtectedHeader({ alg: "HS256" })
  .setExpirationTime("7d")
  .sign(new TextEncoder().encode(process.env.JWT_SECRET!));

const response = NextResponse.json({
  ok: true,
  username: user.username,
});

response.cookies.set("strom_session", token, {
  httpOnly: true,
  secure: false, // since you're using http://74.225.253.91
  sameSite: "lax",
  maxAge: 60 * 60 * 24 * 7,
  path: "/",
});

return response;
  } catch (err) {
    console.error("[login]", err);
    return NextResponse.json({ error: "Server error." }, { status: 500 });
  }
}
