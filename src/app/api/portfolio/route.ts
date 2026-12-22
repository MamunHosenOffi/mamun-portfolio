import { NextResponse } from "next/server";
import { isOwnerAuthenticated } from "@/lib/auth";
import {
  PortfolioBundle,
  readPortfolioBundle,
  writePortfolioBundle,
} from "@/lib/portfolio-store";

export async function GET() {
  const bundle = await readPortfolioBundle();
  return NextResponse.json(bundle);
}

export async function PUT(request: Request) {
  const authenticated = await isOwnerAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ ok: false, message: "Unauthorized" }, { status: 401 });
  }

  try {
    const bundle = (await request.json()) as PortfolioBundle;
    await writePortfolioBundle(bundle);
    return NextResponse.json({ ok: true, message: "Portfolio updated." });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Failed to persist portfolio data." },
      { status: 500 }
    );
  }
}
