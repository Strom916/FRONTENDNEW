import { NextRequest, NextResponse } from "next/server";
import { query } from "@/lib/db";
import { hashPassword, createSession } from "@/lib/auth";

interface UserRow { id: number }

export async function POST(req: NextRequest) {
  try {
    const { username, email, phone, password } = await req.json();

    if (!username || !email || !phone || !password)
      return NextResponse.json({ error: "All fields are required." }, { status: 400 });

    if (username.length < 3 || username.length > 32 || !/^[a-zA-Z0-9_]+$/.test(username))
      return NextResponse.json({ error: "Username must be 3–32 chars, letters/numbers/underscores only." }, { status: 400 });

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return NextResponse.json({ error: "Invalid email address." }, { status: 400 });

    if (!/^\+?[\d\s\-().]{7,20}$/.test(phone))
      return NextResponse.json({ error: "Invalid phone number." }, { status: 400 });

    if (password.length < 8)
      return NextResponse.json({ error: "Password must be at least 8 characters." }, { status: 400 });

    const existing = await query<UserRow[]>(
      "SELECT id FROM users WHERE email = ? OR username = ? LIMIT 1",
      [email, username]
    );
    if (existing.length > 0)
      return NextResponse.json({ error: "Email or username already in use." }, { status: 409 });

    const passwordHash = await hashPassword(password);
    const result: any = await query(
      "INSERT INTO users (username, email, phone, password_hash) VALUES (?, ?, ?, ?)",
      [username, email, phone, passwordHash]
    );

    await createSession(result.insertId, username);
    return NextResponse.json({ ok: true, username }, { status: 201 });
  } catch (err: any) {
    console.error("[signup]", err);
    return NextResponse.json({ error: "Server error. Please try again." }, { status: 500 });
  }
}
