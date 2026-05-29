import { NextResponse } from "next/server";
import { getOverviewStats } from "@/lib/stats";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const stats = await getOverviewStats();
    return NextResponse.json(stats);
  } catch (error) {
    console.error("Stats overview error:", error);
    return NextResponse.json({ error: "Failed to load stats" }, { status: 500 });
  }
}
