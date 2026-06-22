import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";

const SECRET = new TextEncoder().encode(process.env.JWT_SECRET!);
const COOKIE = "strom_session";

export async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, 12);
}

export async function verifyPassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}

export async function createSession(userId: number, username: string) {
  const token = await new SignJWT({ sub: String(userId), username })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("7d")
    .sign(SECRET);

  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
  });
}

export async function getSession(): Promise<{ userId: number; username: string } | null> {
  const cookieStore = await cookies();

  console.log("ALL COOKIES:", cookieStore.getAll());

  const token = cookieStore.get(COOKIE)?.value;

  console.log("TOKEN:", token);

  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, SECRET);

    console.log("PAYLOAD:", payload);

    return {
      userId: Number(payload.sub),
      username: payload.username as string,
    };
  } catch (err) {
    console.log("JWT ERROR:", err);
    return null;
  }
}


export async function destroySession() {
  (await cookies()).delete(COOKIE);
}
