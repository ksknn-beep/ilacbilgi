export type PatientType = "pediatric" | "adult";
export type WeightUnit = "kg" | "lb";
export type RouteType = "oral" | "iv" | "im" | "topical";

export interface DoseRange {
  min: number;
  max: number;
  unit: string; // e.g. "mg/kg/gün", "mg/gün"
  perKg: boolean;
  frequency: string;
  route: RouteType;
  notes?: string;
}

export interface DosingDrug {
  id: string;
  name: string;
  genericName: string;
  category: string;
  availableForms: string[];
  pediatric: {
    minAge: number; // months
    maxAge: number; // months (999 = no limit)
    minWeight?: number; // kg
    maxWeight?: number; // kg
    doses: DoseRange[];
    specialNotes: string[];
    maxDailyDose?: { value: number; unit: string };
  };
  adult: {
    minWeight?: number;
    doses: DoseRange[];
    specialNotes: string[];
    maxDailyDose?: { value: number; unit: string };
  };
  renalAdjustment?: string;
  hepaticAdjustment?: string;
  pregnancyCategory: string;
}

export const DOSING_DRUGS: DosingDrug[] = [
  {
    id: "amoksisilin",
    name: "Amoksisilin",
    genericName: "Amoxicillin",
    category: "Antibiyotik",
    availableForms: ["Süspansiyon 250 mg/5 mL", "Kapsül 500 mg", "Tablet 1000 mg"],
    pediatric: {
      minAge: 1,
      maxAge: 999,
      doses: [
        {
          min: 25, max: 45, unit: "mg/kg/gün", perKg: true,
          frequency: "8 saatte bir (3×1)", route: "oral",
          notes: "Standart enfeksiyonlar için",
        },
        {
          min: 80, max: 90, unit: "mg/kg/gün", perKg: true,
          frequency: "12 saatte bir (2×1)", route: "oral",
          notes: "Yüksek dirençli pnömokok şüphesi",
        },
      ],
      specialNotes: [
        "40 kg üzeri çocuklar yetişkin dozu alabilir",
        "Süspansiyon formu tercih edilir",
        "Besinlerle birlikte alınabilir",
      ],
      maxDailyDose: { value: 3000, unit: "mg/gün" },
    },
    adult: {
      doses: [
        {
          min: 500, max: 500, unit: "mg", perKg: false,
          frequency: "8 saatte bir (3×1)", route: "oral",
          notes: "Hafif-orta enfeksiyonlar",
        },
        {
          min: 875, max: 875, unit: "mg", perKg: false,
          frequency: "12 saatte bir (2×1)", route: "oral",
          notes: "Augmentin kombinasyonu ile",
        },
        {
          min: 1000, max: 1000, unit: "mg", perKg: false,
          frequency: "12 saatte bir (2×1)", route: "oral",
          notes: "Ağır enfeksiyonlar",
        },
      ],
      specialNotes: [
        "Renal yetmezlikte doz ayarlaması gerekebilir",
        "Penisilin alerjisinde kontrendike",
      ],
      maxDailyDose: { value: 3000, unit: "mg/gün" },
    },
    renalAdjustment: "GFR 10-30: 12 saatte bir. GFR <10: 24 saatte bir. Hemodiyaliz: doz sonrası ek doz",
    pregnancyCategory: "B",
  },
  {
    id: "ibuprofen",
    name: "İbuprofen",
    genericName: "Ibuprofen",
    category: "NSAİİ / Analjezik",
    availableForms: ["Süspansiyon 100 mg/5 mL", "Tablet 200 mg", "Tablet 400 mg", "Tablet 600 mg"],
    pediatric: {
      minAge: 3,
      maxAge: 999,
      minWeight: 5,
      doses: [
        {
          min: 5, max: 10, unit: "mg/kg/doz", perKg: true,
          frequency: "6-8 saatte bir (3-4×1)", route: "oral",
          notes: "Ateş ve ağrı için",
        },
      ],
      specialNotes: [
        "3 ay altı bebeklerde kullanılmaz",
        "5 kg altı kullanılmaz",
        "Aç karnına verilmemeli",
        "Maksimum 5 gün kullanın",
      ],
      maxDailyDose: { value: 40, unit: "mg/kg/gün" },
    },
    adult: {
      doses: [
        {
          min: 400, max: 600, unit: "mg", perKg: false,
          frequency: "6-8 saatte bir (3-4×1)", route: "oral",
          notes: "Hafif-orta ağrı",
        },
        {
          min: 400, max: 800, unit: "mg", perKg: false,
          frequency: "8 saatte bir (3×1)", route: "oral",
          notes: "Romatoid artrit",
        },
      ],
      specialNotes: [
        "Yemekle alın",
        "Mide koruyucu ile kombine edilebilir",
        "Hipertansiyon ve böbrek hastalığında dikkatli kullanın",
      ],
      maxDailyDose: { value: 3200, unit: "mg/gün" },
    },
    renalAdjustment: "GFR <30: kullanımdan kaçının",
    hepaticAdjustment: "Ciddi hepatik yetmezlikte kontrendike",
    pregnancyCategory: "C (1-2. trimester), D (3. trimester)",
  },
  {
    id: "parasetamol",
    name: "Parasetamol (Asetaminofen)",
    genericName: "Paracetamol",
    category: "Analjezik / Antipiretik",
    availableForms: ["Şurup 120 mg/5 mL", "Damla 100 mg/mL", "Tablet 500 mg", "Tablet 1000 mg", "Supozituvar 125 mg", "Supozituvar 250 mg"],
    pediatric: {
      minAge: 0,
      maxAge: 999,
      doses: [
        {
          min: 10, max: 15, unit: "mg/kg/doz", perKg: true,
          frequency: "4-6 saatte bir (4-6×1)", route: "oral",
          notes: "Ateş ve ağrı için standart doz",
        },
        {
          min: 15, max: 20, unit: "mg/kg/doz", perKg: true,
          frequency: "6-8 saatte bir (3-4×1)", route: "oral",
          notes: "Rektal yol (supozituvar)",
        },
      ],
      specialNotes: [
        "Yenidoğanlarda dozlar farklıdır; neonatolog önerisine göre",
        "Minimum 4 saat ara ile kullanın",
        "Karaciğer hastalığında dikkatli kullanın",
      ],
      maxDailyDose: { value: 75, unit: "mg/kg/gün (maks. 4000 mg)" },
    },
    adult: {
      doses: [
        {
          min: 500, max: 1000, unit: "mg", perKg: false,
          frequency: "4-6 saatte bir (4-6×1)", route: "oral",
          notes: "Standart doz",
        },
        {
          min: 1000, max: 1000, unit: "mg", perKg: false,
          frequency: "6-8 saatte bir (3-4×1)", route: "iv",
          notes: "IV infüzyon (30 dk üzerinde)",
        },
      ],
      specialNotes: [
        "Karaciğer yetmezliğinde maksimum 2000 mg/gün",
        "Alkol kullananlarda dikkatli",
        "Diğer parasetamol içeren preparatlarla birlikte kullanmayın",
      ],
      maxDailyDose: { value: 4000, unit: "mg/gün" },
    },
    hepaticAdjustment: "Ciddi hepatik yetmezlikte günlük doz 2 g'ı aşmamalı",
    pregnancyCategory: "B",
  },
  {
    id: "metformin",
    name: "Metformin",
    genericName: "Metformin HCl",
    category: "Antidiyabetik",
    availableForms: ["Tablet 500 mg", "Tablet 850 mg", "Tablet 1000 mg", "XR Tablet 500 mg", "XR Tablet 750 mg"],
    pediatric: {
      minAge: 120, // 10 yaş
      maxAge: 999,
      minWeight: 30,
      doses: [
        {
          min: 500, max: 500, unit: "mg", perKg: false,
          frequency: "Günde 2 kez (2×1)", route: "oral",
          notes: "Başlangıç dozu; 1-2 haftada bir 500 mg artırın",
        },
      ],
      specialNotes: [
        "10 yaş altı kullanılmaz",
        "Yemekle alın",
        "Böbrek fonksiyonunu izleyin",
      ],
      maxDailyDose: { value: 2000, unit: "mg/gün" },
    },
    adult: {
      doses: [
        {
          min: 500, max: 850, unit: "mg", perKg: false,
          frequency: "Günde 2-3 kez (2-3×1)", route: "oral",
          notes: "Başlangıç dozu",
        },
        {
          min: 1000, max: 2000, unit: "mg", perKg: false,
          frequency: "Günde 2 kez (2×1)", route: "oral",
          notes: "İdame dozu",
        },
        {
          min: 500, max: 2000, unit: "mg", perKg: false,
          frequency: "Günde 1 kez (1×1)", route: "oral",
          notes: "XR (uzun etkili) form",
        },
      ],
      specialNotes: [
        "Yemekle alın, mide yan etkilerini azaltır",
        "Kontrast madde öncesi 48 saat kesin",
        "GFR 30-45 arası dikkatli kullan",
      ],
      maxDailyDose: { value: 3000, unit: "mg/gün" },
    },
    renalAdjustment: "GFR 30-45: maksimum 1000 mg/gün. GFR <30: kontrendike",
    pregnancyCategory: "B",
  },
  {
    id: "amlodipin",
    name: "Amlodipin",
    genericName: "Amlodipine Besylate",
    category: "Kalsiyum Kanal Blokörü",
    availableForms: ["Tablet 5 mg", "Tablet 10 mg"],
    pediatric: {
      minAge: 72, // 6 yaş
      maxAge: 204, // 17 yaş
      doses: [
        {
          min: 2.5, max: 5, unit: "mg/gün", perKg: false,
          frequency: "Günde 1 kez (1×1)", route: "oral",
          notes: "6-17 yaş hipertansiyon",
        },
      ],
      specialNotes: [
        "6 yaş altında güvenlilik verisi yetersiz",
        "Yavaş etki başlangıcı (7-14 gün)",
      ],
      maxDailyDose: { value: 5, unit: "mg/gün" },
    },
    adult: {
      doses: [
        {
          min: 5, max: 5, unit: "mg/gün", perKg: false,
          frequency: "Günde 1 kez (1×1)", route: "oral",
          notes: "Başlangıç dozu — hipertansiyon/anjina",
        },
        {
          min: 10, max: 10, unit: "mg/gün", perKg: false,
          frequency: "Günde 1 kez (1×1)", route: "oral",
          notes: "İdame/maksimum doz",
        },
      ],
      specialNotes: [
        "Yemekten bağımsız alınabilir",
        "Atlamış doz hatırlanırsa alın; bir sonrakine yakınsa atlayın",
        "Ani bırakmayın",
      ],
      maxDailyDose: { value: 10, unit: "mg/gün" },
    },
    hepaticAdjustment: "Başlangıç dozu 2.5 mg/gün",
    pregnancyCategory: "C",
  },
  {
    id: "siprofloksasin",
    name: "Siprofloksasin",
    genericName: "Ciprofloxacin HCl",
    category: "Antibiyotik (Fluorokinolon)",
    availableForms: ["Tablet 250 mg", "Tablet 500 mg", "Tablet 750 mg", "IV 200 mg/100 mL", "IV 400 mg/200 mL"],
    pediatric: {
      minAge: 12,
      maxAge: 204,
      doses: [
        {
          min: 10, max: 20, unit: "mg/kg/doz", perKg: true,
          frequency: "12 saatte bir (2×1)", route: "oral",
          notes: "Komplike üriner sistem enfeksiyonu, pyelonefrit",
        },
        {
          min: 6, max: 10, unit: "mg/kg/doz", perKg: true,
          frequency: "8 saatte bir (3×1)", route: "iv",
          notes: "IV kullanım",
        },
      ],
      specialNotes: [
        "Florkinolonlar çocuklarda kıkırdak hasarı riski taşır",
        "Sadece özel endikasyonlarda kullanılmalı",
        "1 yaş altı önerilmez",
      ],
      maxDailyDose: { value: 750, unit: "mg/doz" },
    },
    adult: {
      doses: [
        {
          min: 250, max: 500, unit: "mg", perKg: false,
          frequency: "12 saatte bir (2×1)", route: "oral",
          notes: "Basit üriner sistem enfeksiyonu",
        },
        {
          min: 500, max: 750, unit: "mg", perKg: false,
          frequency: "12 saatte bir (2×1)", route: "oral",
          notes: "Ağır enfeksiyonlar, pnömoni",
        },
        {
          min: 400, max: 400, unit: "mg", perKg: false,
          frequency: "8-12 saatte bir", route: "iv",
          notes: "IV kullanım",
        },
      ],
      specialNotes: [
        "Süt ürünleri ve antasitlerle birlikte almayın",
        "QT uzaması riskine dikkat",
        "Tendon rüptürü riski (özellikle yaşlı, steroid kullananlar)",
      ],
      maxDailyDose: { value: 1500, unit: "mg/gün (oral)" },
    },
    renalAdjustment: "GFR 30-50: 250-500 mg 12 saatte bir. GFR <30: 250-500 mg 18 saatte bir",
    pregnancyCategory: "C",
  },
];

export function calculateDose(
  drug: DosingDrug,
  patientType: PatientType,
  weightKg: number,
  ageMonths: number
): { dose: DoseRange; calculated: { min: number; max: number; unit: string; label: string } }[] {
  const dosesSource = patientType === "pediatric" ? drug.pediatric.doses : drug.adult.doses;

  return dosesSource.map((d) => {
    if (d.perKg) {
      const minDose = Math.round(d.min * weightKg * 10) / 10;
      const maxDose = Math.round(d.max * weightKg * 10) / 10;

      // Apply max daily dose cap
      const maxDailyDoseSrc =
        patientType === "pediatric" ? drug.pediatric.maxDailyDose : drug.adult.maxDailyDose;
      const freqMultiplier = d.frequency.includes("3×") ? 3 : d.frequency.includes("4×") ? 4 : 2;

      let cappedMin = minDose;
      let cappedMax = maxDose;
      if (maxDailyDoseSrc && d.unit.includes("gün")) {
        const cap = maxDailyDoseSrc.value;
        cappedMin = Math.min(minDose, cap);
        cappedMax = Math.min(maxDose, cap);
      }

      const perDoseMin = Math.round((cappedMin / freqMultiplier) * 10) / 10;
      const perDoseMax = Math.round((cappedMax / freqMultiplier) * 10) / 10;

      return {
        dose: d,
        calculated: {
          min: cappedMin,
          max: cappedMax,
          unit: "mg/gün",
          label: `Günlük: ${cappedMin}–${cappedMax} mg → Doz başına: ${perDoseMin}–${perDoseMax} mg`,
        },
      };
    } else {
      return {
        dose: d,
        calculated: {
          min: d.min,
          max: d.max,
          unit: d.unit,
          label: `${d.min}${d.min !== d.max ? `–${d.max}` : ""} ${d.unit}`,
        },
      };
    }
  });
}
