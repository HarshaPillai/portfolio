import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { password } = body as { password?: string };

  if (!password) {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }

  const expected = process.env.NDA_PASSWORD;
  if (!expected || password !== expected) {
    return NextResponse.json({ error: "Incorrect password" }, { status: 401 });
  }

  const res = NextResponse.json({ success: true });
  res.cookies.set("portfolio_access", "granted", {
    httpOnly: true,
    path: "/",
    maxAge: 60 * 30, // 30 minutes
    sameSite: "lax",
  });
  return res;
}