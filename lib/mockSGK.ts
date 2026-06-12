export type SGKStatus = "fully" | "partial" | "none" | "conditional";
export type PrescriptionTier = "Normal" | "Kırmızı" | "Turuncu" | "Yeşil" | "Mor";

export interface SGKDrug {
  id: string;
  name: string;
  genericName: string;
  atcCode: string;
  manufacturer: string;
  form: string;
  strength: string;
  barcode: string;
  sgkCode: string;
  status: SGKStatus;
  prescriptionTier: PrescriptionTier;
  price: number;
  sgkPrice: number;
  patientContribution: number; // percentage
  quota?: number; // monthly package
  conditions?: string[];
  reportRequired: boolean;
  reportType?: string;
  validUntil?: string;
  therapeuticEquivalents?: string[];
  notes?: string[];
}

export const SGK_DRUGS: SGKDrug[] = [
  {
    id: "augmentin-1000",
    name: "Augmentin 1000 mg Film Tablet 14'lü",
    genericName: "Amoksisilin/Klavulanik Asit",
    atcCode: "J01CR02",
    manufacturer: "GlaxoSmithKline",
    form: "Film Tablet",
    strength: "875/125 mg",
    barcode: "8699522090459",
    sgkCode: "A11.3Y",
    status: "fully",
    prescriptionTier: "Normal",
    price: 89.50,
    sgkPrice: 89.50,
    patientContribution: 20,
    quota: 1,
    reportRequired: false,
    therapeuticEquivalents: ["Amoksiklav 1000 mg", "Clavulin 1000 mg"],
    notes: ["Yatakta yatan hastalarda hekim raporu ile tüm endikasyonlarda kullanılabilir."],
  },
  {
    id: "humira-40",
    name: "Humira 40 mg/0.8 mL Enjeksiyonluk Çözelti",
    genericName: "Adalimumab",
    atcCode: "L04AB04",
    manufacturer: "AbbVie",
    form: "Enjeksiyonluk Çözelti",
    strength: "40 mg/0.8 mL",
    barcode: "8699521800014",
    sgkCode: "L04.1Z",
    status: "conditional",
    prescriptionTier: "Kırmızı",
    price: 4850.00,
    sgkPrice: 4850.00,
    patientContribution: 0,
    reportRequired: true,
    reportType: "Biyolojik İlaç Sağlık Kurulu Raporu",
    validUntil: "2025-06-30",
    conditions: [
      "Romatoloji veya dermatoloji uzmanı tarafından düzenlenmiş sağlık kurulu raporu gereklidir.",
      "Romatoid artrit: en az 2 DMARD'a yetersiz yanıt sonrası kullanılabilir.",
      "Plak psöriyazis: fototerapi ve sistemik tedaviye yanıtsızlık kanıtlanmalıdır.",
      "Crohn hastalığı: biyolojik ilaç naif hastalarda önce infliksimab denenmelidir.",
    ],
    notes: ["6 aylık aralıklarla tedaviye yanıt değerlendirilmeli ve rapor yenilenmelidir."],
  },
  {
    id: "metformin-1000",
    name: "Glucophage 1000 mg Film Tablet 100'lük",
    genericName: "Metformin HCl",
    atcCode: "A10BA02",
    manufacturer: "Merck",
    form: "Film Tablet",
    strength: "1000 mg",
    barcode: "8699597020040",
    sgkCode: "A10.1B",
    status: "fully",
    prescriptionTier: "Normal",
    price: 45.20,
    sgkPrice: 45.20,
    patientContribution: 20,
    quota: 3,
    reportRequired: false,
    therapeuticEquivalents: ["Metformin Sandoz 1000 mg", "Diaformin 1000 mg"],
    notes: ["Tip 2 DM birinci basamak tedavisinde tercih edilmesi gereken ilaçtır."],
  },
  {
    id: "enbrel-50",
    name: "Enbrel 50 mg/mL Enjeksiyonluk Çözelti",
    genericName: "Etanersept",
    atcCode: "L04AB01",
    manufacturer: "Pfizer",
    form: "Enjeksiyonluk Çözelti",
    strength: "50 mg/mL",
    barcode: "8699689010014",
    sgkCode: "L04.2Z",
    status: "conditional",
    prescriptionTier: "Kırmızı",
    price: 5200.00,
    sgkPrice: 5200.00,
    patientContribution: 0,
    reportRequired: true,
    reportType: "Biyolojik İlaç Sağlık Kurulu Raporu",
    validUntil: "2025-09-15",
    conditions: [
      "Romatoid artrit: metotreksat dahil en az 2 DMARD tedavisine yetersiz yanıt.",
      "Ankilozan spondilit: NSAİİ tedavisine yetersiz yanıt (BASDAI ≥4).",
      "Juvenil idiyopatik artrit: MTX dahil DMARD tedavisine dirençli vakalar.",
    ],
  },
  {
    id: "lipitor-40",
    name: "Lipitor 40 mg Film Tablet 30'lu",
    genericName: "Atorvastatin",
    atcCode: "C10AA05",
    manufacturer: "Pfizer",
    form: "Film Tablet",
    strength: "40 mg",
    barcode: "8699689020014",
    sgkCode: "C10.1A",
    status: "partial",
    prescriptionTier: "Normal",
    price: 78.90,
    sgkPrice: 56.40,
    patientContribution: 20,
    quota: 1,
    reportRequired: false,
    therapeuticEquivalents: ["Atorvastatin Sandoz 40 mg", "Sortis 40 mg"],
    notes: [
      "Referans fiyat uygulaması kapsamındadır.",
      "Referans fiyat üstü fark hasta tarafından ödenir.",
    ],
  },
  {
    id: "remicade-100",
    name: "Remicade 100 mg IV Inf. Toz",
    genericName: "İnfliksimab",
    atcCode: "L04AB02",
    manufacturer: "MSD",
    form: "IV İnfüzyon Tozu",
    strength: "100 mg",
    barcode: "8699598100014",
    sgkCode: "L04.3Z",
    status: "conditional",
    prescriptionTier: "Kırmızı",
    price: 3980.00,
    sgkPrice: 3980.00,
    patientContribution: 0,
    reportRequired: true,
    reportType: "Biyolojik İlaç Sağlık Kurulu Raporu",
    conditions: [
      "Romatoloji, gastroenteroloji veya dermatoloji uzman hekimi raporu gereklidir.",
      "Crohn hastalığı ve ülseratif kolitte ilk tercih biyolojik ajan olarak kullanılabilir.",
      "Romatoid artritte anti-TNF naif hastalarda kullanılabilir.",
    ],
  },
  {
    id: "coumadin-5",
    name: "Coumadin 5 mg Tablet 50'lik",
    genericName: "Varfarin Sodyum",
    atcCode: "B01AA03",
    manufacturer: "Bristol-Myers Squibb",
    form: "Tablet",
    strength: "5 mg",
    barcode: "8699501010014",
    sgkCode: "B01.1A",
    status: "fully",
    prescriptionTier: "Normal",
    price: 28.40,
    sgkPrice: 28.40,
    patientContribution: 20,
    quota: 2,
    reportRequired: false,
    notes: ["INR takibi ile kullanılmalıdır."],
  },
  {
    id: "spiriva-18",
    name: "Spiriva 18 mcg İnhalasyon Kapsülü 30'lu",
    genericName: "Tiotropiyum Bromür",
    atcCode: "R03BB04",
    manufacturer: "Boehringer Ingelheim",
    form: "İnhalasyon Kapsülü",
    strength: "18 mcg",
    barcode: "8699506100014",
    sgkCode: "R03.3B",
    status: "conditional",
    prescriptionTier: "Turuncu",
    price: 285.00,
    sgkPrice: 285.00,
    patientContribution: 20,
    reportRequired: true,
    reportType: "Göğüs Hastalıkları Uzman Raporu",
    conditions: [
      "KOAH tanısıyla göğüs hastalıkları uzmanı tarafından düzenlenen rapor gereklidir.",
      "Spirometri ile FEV1/FVC <0.70 kanıtlanmalıdır.",
    ],
    notes: ["6 aylık aralıklarla takip raporu gereklidir."],
  },
];

export function searchSGK(query: string): SGKDrug[] {
  if (!query.trim()) return SGK_DRUGS;
  const q = query.toLowerCase();
  return SGK_DRUGS.filter(
    (d) =>
      d.name.toLowerCase().includes(q) ||
      d.genericName.toLowerCase().includes(q) ||
      d.barcode.includes(q) ||
      d.sgkCode.toLowerCase().includes(q) ||
      d.atcCode.toLowerCase().includes(q)
  );
}

export const STATUS_META: Record<SGKStatus, { label: string; color: string; bg: string; border: string; icon: string }> = {
  fully: { label: "Tam Geri Ödeme", color: "#1E7A1E", bg: "#EAF5EA", border: "#B8E0B8", icon: "✓" },
  partial: { label: "Kısmi Geri Ödeme", color: "#D35400", bg: "#FEF3E2", border: "#FAD7A0", icon: "~" },
  conditional: { label: "Koşullu Geri Ödeme", color: "#1A5EA8", bg: "#E6F1FB", border: "#B5D4F4", icon: "!" },
  none: { label: "Geri Ödeme Yok", color: "#8FA5B0", bg: "#F4F8FA", border: "#E2EDF2", icon: "✗" },
};
