import crypto from "crypto";
import fs from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { isOwnerAuthenticated } from "@/lib/auth";

function safeEqual(aStr: string, bStr: string): boolean {
  const aHash = crypto.createHash("sha256").update(aStr).digest();
  const bHash = crypto.createHash("sha256").update(bStr).digest();
  return crypto.timingSafeEqual(aHash, bHash);
}

export async function POST(request: Request) {
  const authenticated = await isOwnerAuthenticated();
  if (!authenticated) {
    return NextResponse.json(
      { ok: false, message: "Unauthorized. Please sign in first." },
      { status: 401 }
    );
  }

  let body: { currentPassword?: string; newPassword?: string; confirmPassword?: string };
  try {
    body = (await request.json()) as {
      currentPassword?: string;
      newPassword?: string;
      confirmPassword?: string;
    };
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const currentPassword = body.currentPassword ?? "";
  const newPassword = body.newPassword ?? "";
  const confirmPassword = body.confirmPassword ?? "";

  const configuredPassword = process.env.ADMIN_PASSWORD ?? "";
  if (!configuredPassword || !safeEqual(currentPassword, configuredPassword)) {
    return NextResponse.json(
      { ok: false, message: "Current password is incorrect." },
      { status: 403 }
    );
  }

  if (newPassword.length < 8) {
    return NextResponse.json(
      { ok: false, message: "New password must be at least 8 characters long." },
      { status: 400 }
    );
  }

  if (/[\r\n]/.test(newPassword)) {
    return NextResponse.json(
      { ok: false, message: "New password cannot contain line breaks." },
      { status: 400 }
    );
  }

  if (newPassword !== confirmPassword) {
    return NextResponse.json(
      { ok: false, message: "New password and confirm password do not match." },
      { status: 400 }
    );
  }

  if (process.env.VERCEL === "1") {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Password cannot be modified at runtime on Vercel. Update ADMIN_PASSWORD in Vercel Settings → Environment Variables and redeploy.",
      },
      { status: 501 }
    );
  }

  const envPath = path.join(process.cwd(), ".env.local");
  try {
    let envContent = "";
    try {
      envContent = await fs.readFile(envPath, "utf8");
    } catch {
      envContent = "";
    }

    const lineRegex = /^ADMIN_PASSWORD=.*$/m;
    const newLine = `ADMIN_PASSWORD=${newPassword}`;
    const updated = lineRegex.test(envContent)
      ? envContent.replace(lineRegex, newLine)
      : `${envContent.trimEnd()}\n${newLine}\n`.replace(/^\n/, "");

    await fs.writeFile(envPath, updated, "utf8");
    process.env.ADMIN_PASSWORD = newPassword;

    return NextResponse.json({
      ok: true,
      message: "Owner password updated in .env.local and active immediately.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Could not write to .env.local. Please update ADMIN_PASSWORD directly in your environment config.",
      },
      { status: 500 }
    );
  }
}