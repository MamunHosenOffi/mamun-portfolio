import crypto from "crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE_NAME = "portfolio_owner_session";

const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const SESSION_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

interface AttemptRecord {
  count: number;
  resetAt: number;
}

const loginAttempts = new Map<string, AttemptRecord>();

export function isAuthConfigured(): boolean {
  const hasPassword = Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD.length >= 8);
  const hasSecret = Boolean(process.env.AUTH_SECRET && process.env.AUTH_SECRET.length >= 32);
  return hasPassword && hasSecret;
}

function getAuthSecret(): string | null {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32) return null;
  return secret;
}

function safeEqual(aStr: string, bStr: string): boolean {
  const aHash = crypto.createHash("sha256").update(aStr).digest();
  const bHash = crypto.createHash("sha256").update(bStr).digest();
  return crypto.timingSafeEqual(aHash, bHash);
}

export function checkRateLimit(key: string): { allowed: boolean; retryAfterSec?: number } {
  const now = Date.now();
  const record = loginAttempts.get(key);
  if (!record || record.resetAt <= now) {
    return { allowed: true };
  }
  if (record.count >= MAX_ATTEMPTS) {
    return { allowed: false, retryAfterSec: Math.ceil((record.resetAt - now) / 1000) };
  }
  return { allowed: true };
}

export function recordFailedAttempt(key: string): void {
  const now = Date.now();
  const record = loginAttempts.get(key);
  if (!record || record.resetAt <= now) {
    loginAttempts.set(key, { count: 1, resetAt: now + WINDOW_MS });
  } else {
    record.count += 1;
    loginAttempts.set(key, record);
  }
}

export function clearAttempts(key: string): void {
  loginAttempts.delete(key);
}

export function verifyOwnerCredentials(email: string, password: string): boolean {
  const configuredPassword = process.env.ADMIN_PASSWORD;
  if (!configuredPassword || configuredPassword.length < 8) return false;

  const configuredEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (configuredEmail && email) {
    if (!safeEqual(email.trim().toLowerCase(), configuredEmail)) {
      return false;
    }
  }

  return safeEqual(password, configuredPassword);
}

export function createSessionToken(): string | null {
  const secret = getAuthSecret();
  if (!secret) return null;

  const payload = JSON.stringify({
    role: "owner",
    nonce: crypto.randomBytes(16).toString("hex"),
    exp: Date.now() + SESSION_TTL_MS,
  });
  const encoded = Buffer.from(payload).toString("base64url");
  const sig = crypto.createHmac("sha256", secret).update(encoded).digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  const secret = getAuthSecret();
  if (!secret || !token || !token.includes(".")) return false;
  const [encoded, sig] = token.split(".");
  if (!encoded || !sig) return false;

  const expectedSig = crypto.createHmac("sha256", secret).update(encoded).digest("base64url");
  if (!safeEqual(sig, expectedSig)) return false;

  try {
    const parsed = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as {
      role?: string;
      exp?: number;
    };
    return parsed.role === "owner" && typeof parsed.exp === "number" && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

export async function isOwnerAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}
