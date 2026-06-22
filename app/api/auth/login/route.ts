import { NextRequest, NextResponse } from "next/server";
import { query } from "@/lib/db";
import { verifyPassword, createSession } from "@/lib/auth";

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

    await createSession(user.id, user.username);
    return NextResponse.json({ ok: true, username: user.username });
  } catch (err) {
    console.error("[login]", err);
    return NextResponse.json({ error: "Server error." }, { status: 500 });
  }
}
