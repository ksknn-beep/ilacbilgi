import { NextRequest, NextResponse } from "next/server";
import { calculateDose, DOSING_DRUGS } from "@/lib/mockDosing";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const drugId = searchParams.get("drug");
  const weightStr = searchParams.get("weight");
  const ageMonthsStr = searchParams.get("age_months");
  const patientType = searchParams.get("patient_type") === "pediatric" ? "pediatric" : "adult";

  if (!drugId) {
    return NextResponse.json({
      drugs: DOSING_DRUGS.map((d) => ({
        id: d.id,
        name: d.name,
        category: d.category,
        availableForms: d.availableForms,
      })),
    });
  }

  const drug = DOSING_DRUGS.find((d) => d.id === drugId);
  if (!drug) {
    return NextResponse.json({ error: "İlaç bulunamadı." }, { status: 404 });
  }

  const weight = weightStr ? parseFloat(weightStr) : NaN;
  const ageMonths = ageMonthsStr ? parseFloat(ageMonthsStr) : 0;

  if (isNaN(weight) || weight <= 0) {
    return NextResponse.json({ error: "Geçerli bir kilo (kg) belirtilmelidir." }, { status: 400 });
  }

  const doses = calculateDose(drug, patientType, weight, ageMonths);
  return NextResponse.json({ drug: { id: drug.id, name: drug.name }, doses });
}
