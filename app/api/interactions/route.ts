import { NextRequest, NextResponse } from "next/server";
import { checkInteractions, DRUG_LIST } from "@/lib/mockInteractions";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const drugsParam = searchParams.get("drugs");

  // Return drug list when no drugs specified
  if (!drugsParam) {
    return NextResponse.json({ drugs: DRUG_LIST });
  }

  const drugs = drugsParam.split(",").map((d) => d.trim()).filter(Boolean);
  if (drugs.length < 2) {
    return NextResponse.json(
      { error: "En az 2 ilaç belirtilmelidir." },
      { status: 400 }
    );
  }
  if (drugs.length > 8) {
    return NextResponse.json(
      { error: "En fazla 8 ilaç kontrol edilebilir." },
      { status: 400 }
    );
  }

  const interactions = checkInteractions(drugs);
  return NextResponse.json({ interactions, count: interactions.length });
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  if (!body || !Array.isArray(body.drugs)) {
    return NextResponse.json({ error: "Geçersiz istek gövdesi." }, { status: 400 });
  }

  const { drugs } = body as { drugs: string[] };
  if (drugs.length < 2) {
    return NextResponse.json(
      { error: "En az 2 ilaç belirtilmelidir." },
      { status: 400 }
    );
  }

  const interactions = checkInteractions(drugs);
  return NextResponse.json({ interactions, count: interactions.length });
}
