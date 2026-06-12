import { NextRequest, NextResponse } from "next/server";
import { searchSGK } from "@/lib/mockSGK";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") ?? "";
  const status = searchParams.get("status");

  let results = searchSGK(q);

  if (status && status !== "all") {
    results = results.filter((d) => d.status === status);
  }

  return NextResponse.json({ results, total: results.length });
}
