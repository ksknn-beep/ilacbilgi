import { NextRequest, NextResponse } from "next/server";
import { getDrug } from "@/lib/mockDrugs";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const drug = getDrug(slug);
  if (!drug) {
    return NextResponse.json({ error: "İlaç bulunamadı." }, { status: 404 });
  }
  return NextResponse.json(drug);
}
