import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isOwnerAuthenticated } from "@/lib/auth";
import {
  PortfolioBundle,
  readPortfolioBundle,
  writePortfolioBundle,
} from "@/lib/portfolio-store";

export const dynamic = "force-dynamic";

export async function GET() {
  const bundle = await readPortfolioBundle();
  return NextResponse.json(bundle, {
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}

export async function PUT(request: Request) {
  const authenticated = await isOwnerAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ ok: false, message: "Unauthorized" }, { status: 401 });
  }

  try {
    const bundle = (await request.json()) as PortfolioBundle;
    await writePortfolioBundle(bundle);
    revalidatePath("/", "layout");
    revalidatePath("/projects/[slug]", "page");
    revalidatePath("/blog/[slug]", "page");
    return NextResponse.json({ ok: true, message: "Portfolio updated live." });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to persist portfolio data.";
    return NextResponse.json({ ok: false, message }, { status: 500 });
  }
}