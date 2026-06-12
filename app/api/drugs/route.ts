import { NextRequest, NextResponse } from "next/server";
import { mockDrugs } from "@/lib/mockDrugs";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.toLowerCase() ?? "";
  const limit = parseInt(searchParams.get("limit") ?? "20");

  const all = Object.entries(mockDrugs);
  const results = all
    .filter(([, d]) =>
      !q ||
      d.name.toLowerCase().includes(q) ||
      d.genericName.toLowerCase().includes(q) ||
      d.manufacturer.toLowerCase().includes(q) ||
      d.activeIngredients.some((i) => i.name.toLowerCase().includes(q))
    )
    .slice(0, limit)
    .map(([slug, d]) => ({
      id: d.id,
      slug,
      name: d.name,
      genericName: d.genericName,
      manufacturer: d.manufacturer,
      form: d.form,
      strength: d.strength,
      atcCode: d.atcCode,
      sgk: d.sgk,
      prescriptionType: d.prescriptionType,
      status: d.status,
    }));

  return NextResponse.json({ results, total: results.length });
}
