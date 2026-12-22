import { NextResponse } from "next/server";
import { isOwnerAuthenticated } from "@/lib/auth";

export async function GET() {
  const authenticated = await isOwnerAuthenticated();
  return NextResponse.json({
    authenticated,
    configured: Boolean(process.env.ADMIN_PASSWORD),
  });
}
