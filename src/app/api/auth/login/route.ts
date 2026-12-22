import { NextResponse } from "next/server";
import {
  checkRateLimit,
  clearAttempts,
  createSessionToken,
  isAuthConfigured,
  recordFailedAttempt,
  SESSION_COOKIE_NAME,
  verifyOwnerCredentials,
} from "@/lib/auth";

export async function POST(request: Request) {
  if (!isAuthConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        message:
          "Owner login is locked: set ADMIN_PASSWORD (8+ chars) and AUTH_SECRET (32+ chars) in .env.local.",
      },
      { status: 503 }
    );
  }

  const forwarded = request.headers.get("x-forwarded-for");
  const clientKey = forwarded ? forwarded.split(",")[0].trim() : "local";

  const rate = checkRateLimit(clientKey);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        message: `Too many failed attempts. Try again in ${rate.retryAfterSec}s.`,
      },
      { status: 429 }
    );
  }

  let body: { email?: string; password?: string };
  try {
    body = (await request.json()) as { email?: string; password?: string };
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid JSON." }, { status: 400 });
  }

  if (!body.password || !verifyOwnerCredentials(body.email ?? "", body.password)) {
    recordFailedAttempt(clientKey);
    return NextResponse.json(
      { ok: false, message: "Invalid credentials." },
      { status: 401 }
    );
  }

  clearAttempts(clientKey);
  const token = createSessionToken();
  if (!token) {
    return NextResponse.json(
      { ok: false, message: "Server auth secret is missing." },
      { status: 503 }
    );
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24,
  });
  return response;
}
