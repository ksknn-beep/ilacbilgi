export interface ActiveIngredient {
  id: string;
  name: string;
  latinName: string;
  pharmacologicalClass: string;
  atcCode: string;
  mechanismOfAction: string;
  indications: string[];
  sideEffects: string[];
  contraindications: string[];
  halfLife: string;
  drugCount: number;
  drugs: { name: string; slug: string; form: string; strength: string }[];
}

export const ACTIVE_INGREDIENTS: ActiveIngredient[] = [
  {
    id: "amoksisilin",
    name: "Amoksisilin",
    latinName: "Amoxicillinum",
    pharmacologicalClass: "Aminopenisilin Antibiyotik",
    atcCode: "J01CA04",
    mechanismOfAction:
      "Bakteri hücre duvarı sentezini inhibe ederek penisilin bağlayıcı proteinlere (PBP) bağlanır. Hücre duvarı lizisine ve bakteriyel ölüme yol açar.",
    indications: [
      "Üst ve alt solunum yolu enfeksiyonları",
      "Üriner sistem enfeksiyonları",
      "Deri ve yumuşak doku enfeksiyonları",
      "H. pylori eradikasyonu (kombinasyon tedavisinde)",
      "Akut otitis media",
    ],
    sideEffects: ["Diyare", "Bulantı", "Döküntü", "Alerjik reaksiyon", "Kandida enfeksiyonu"],
    contraindications: ["Penisilin alerjisi", "Amoksisilin hipersensitivitesi"],
    halfLife: "1–1,5 saat",
    drugCount: 28,
    drugs: [
      { name: "Amoksisilin 500 mg Kapsül", slug: "amoksisilin-500", form: "Kapsül", strength: "500 mg" },
      { name: "Augmentin 1000 mg Film Tablet", slug: "augmentin", form: "Film Tablet", strength: "875/125 mg" },
      { name: "Amoksisilin 250 mg/5 ml Süspansiyon", slug: "amoksisilin-susp", form: "Süspansiyon", strength: "250 mg/5 ml" },
    ],
  },
  {
    id: "klavulanik-asit",
    name: "Klavulanik Asit",
    latinName: "Acidum clavulanicum",
    pharmacologicalClass: "Beta-laktamaz İnhibitörü",
    atcCode: "J01CR02",
    mechanismOfAction:
      "Beta-laktamaz enzimlerini irreversibl olarak inhibe eder. Tek başına antibakteriyel etkisi zayıftır; amoksisilin gibi penisilinlerle kombinasyon halinde kullanılır.",
    indications: [
      "Amoksisilin ile kombinasyonda geniş spektrumlu enfeksiyonlar",
      "Beta-laktamaz üreten bakterilerin neden olduğu enfeksiyonlar",
    ],
    sideEffects: ["Hepatotoksisite (nadir)", "Bulantı", "Diyare", "Döküntü"],
    contraindications: ["Klavulanat hipersensitivitesi", "Önceki amoksisilin/klavulanat ilişkili sarılık"],
    halfLife: "1 saat",
    drugCount: 8,
    drugs: [
      { name: "Augmentin 1000 mg Film Tablet", slug: "augmentin", form: "Film Tablet", strength: "875/125 mg" },
      { name: "Augmentin BID 400 mg/57 mg Süspansiyon", slug: "augmentin-bid-susp", form: "Süspansiyon", strength: "400/57 mg/5 ml" },
    ],
  },
  {
    id: "ibuprofen",
    name: "İbuprofen",
    latinName: "Ibuprofenum",
    pharmacologicalClass: "Non-steroid Anti-inflamatuvar (NSAID)",
    atcCode: "M01AE01",
    mechanismOfAction:
      "COX-1 ve COX-2 enzimlerini non-selektif olarak inhibe ederek prostaglandin sentezini azaltır. Ağrı kesici, ateş düşürücü ve anti-inflamatuvar etki gösterir.",
    indications: [
      "Hafif-orta şiddetli ağrı",
      "Ateş",
      "Romatoid artrit",
      "Osteoartrit",
      "Dismenore",
      "Migren",
    ],
    sideEffects: ["Gastrointestinal irritasyon", "Peptik ülser", "Böbrek fonksiyon bozukluğu", "Kardiyovasküler risk (uzun süreli kullanım)"],
    contraindications: ["Aktif peptik ülser", "Şiddetli kalp yetmezliği", "NSAID alerjisi", "3. trimester gebelik"],
    halfLife: "2 saat",
    drugCount: 45,
    drugs: [
      { name: "Advil 400 mg Film Tablet", slug: "advil-400", form: "Film Tablet", strength: "400 mg" },
      { name: "Brufen 600 mg Film Tablet", slug: "brufen-600", form: "Film Tablet", strength: "600 mg" },
      { name: "Nurofen 200 mg/5 ml Süspansiyon", slug: "nurofen-susp", form: "Süspansiyon", strength: "200 mg/5 ml" },
    ],
  },
  {
    id: "parasetamol",
    name: "Parasetamol (Asetaminofen)",
    latinName: "Paracetamolum",
    pharmacologicalClass: "Analjezik / Antipiretik",
    atcCode: "N02BE01",
    mechanismOfAction:
      "Merkezi sinir sisteminde COX-3 inhibisyonu ve endokannabinoid sistem aktivasyonu yoluyla ağrı ve ateşi azaltır. Anti-inflamatuvar etkisi periferik dokuda minimaldir.",
    indications: [
      "Hafif-orta şiddetli ağrı",
      "Ateş",
      "Baş ağrısı",
      "Kas-iskelet ağrısı",
      "Soğuk algınlığı belirtileri",
    ],
    sideEffects: ["Hepatotoksisite (aşırı doz)", "Alerjik döküntü (nadir)", "Böbrek hasarı (kronik yüksek doz)"],
    contraindications: ["Şiddetli hepatik yetmezlik", "Parasetamol hipersensitivitesi"],
    halfLife: "2–3 saat",
    drugCount: 62,
    drugs: [
      { name: "Parol 500 mg Film Tablet", slug: "parol-500", form: "Film Tablet", strength: "500 mg" },
      { name: "Tamol 1 g İV İnfüzyon", slug: "tamol-1g", form: "İnfüzyon", strength: "1 g/100 ml" },
      { name: "Panadol 120 mg/5 ml Şurup", slug: "panadol-surup", form: "Şurup", strength: "120 mg/5 ml" },
    ],
  },
  {
    id: "metformin",
    name: "Metformin",
    latinName: "Metforminum",
    pharmacologicalClass: "Biguanid Antidiyabetik",
    atcCode: "A10BA02",
    mechanismOfAction:
      "Karaciğerde glukoneogenezi azaltır, intestinal glukoz emilimini düşürür ve periferik insülin duyarlılığını artırır. AMPK aktivasyonu temel mekanizmadır.",
    indications: [
      "Tip 2 Diabetes Mellitus",
      "Polikistik over sendromu (endikasyon dışı)",
      "Pre-diyabet (endikasyon dışı)",
    ],
    sideEffects: ["Gastrointestinal yan etkiler", "B12 vitamini eksikliği (uzun süreli kullanım)", "Laktik asidoz (nadir)"],
    contraindications: ["eGFR < 30 ml/dak", "Hepatik yetmezlik", "Kontrastlı radyolojik inceleme öncesi"],
    halfLife: "4–9 saat",
    drugCount: 31,
    drugs: [
      { name: "Glucophage 1000 mg Film Tablet", slug: "glucophage-1000", form: "Film Tablet", strength: "1000 mg" },
      { name: "Diaformin XR 500 mg Uzatılmış Salımlı Tablet", slug: "diaformin-xr", form: "Uzatılmış Salımlı Tablet", strength: "500 mg" },
    ],
  },
  {
    id: "atorvastatin",
    name: "Atorvastatin",
    latinName: "Atorvastatinum",
    pharmacologicalClass: "HMG-CoA Redüktaz İnhibitörü (Statin)",
    atcCode: "C10AA05",
    mechanismOfAction:
      "HMG-CoA redüktaz enzimini kompetitif olarak inhibe ederek hepatik kolesterol sentezini azaltır. LDL reseptör ekspresyonunu artırır, LDL-K düşürür.",
    indications: [
      "Hiperkolesterolemi",
      "Kombine hiperlipidemi",
      "Kardiyovasküler risk azaltımı",
      "Koroner kalp hastalığı primer/sekonder korunması",
    ],
    sideEffects: ["Miyopati / rabdomiyoliz (nadir)", "Karaciğer enzim yüksekliği", "Baş ağrısı", "Gastrointestinal şikayetler"],
    contraindications: ["Aktif karaciğer hastalığı", "Gebelik ve emzirme", "Statin hipersensitivitesi"],
    halfLife: "14 saat (aktif metabolit ~20–30 saat)",
    drugCount: 19,
    drugs: [
      { name: "Lipitor 20 mg Film Tablet", slug: "lipitor-20", form: "Film Tablet", strength: "20 mg" },
      { name: "Sortis 40 mg Film Tablet", slug: "sortis-40", form: "Film Tablet", strength: "40 mg" },
    ],
  },
  {
    id: "adalimumab",
    name: "Adalimumab",
    latinName: "Adalimumabu",
    pharmacologicalClass: "TNF-α İnhibitörü (Biyolojik)",
    atcCode: "L04AB04",
    mechanismOfAction:
      "Rekombinant tam insan IgG1 monoklonal antikoru olarak TNF-α'ya spesifik bağlanır ve TNF reseptörü ile etkileşimini bloke eder. İnflamasyonu baskılar.",
    indications: [
      "Romatoid artrit",
      "Psoriyatik artrit",
      "Ankilozan spondilit",
      "Crohn hastalığı",
      "Ülseratif kolit",
      "Plak psoriazisi",
    ],
    sideEffects: ["Enjeksiyon bölgesi reaksiyonu", "Üst solunum yolu enfeksiyonu", "Tüberküloz reaktivasyonu", "Lenfoma (nadir)"],
    contraindications: ["Aktif tüberküloz", "Sepsis", "Ağır enfeksiyonlar", "Orta-şiddetli kalp yetmezliği (NYHA III/IV)"],
    halfLife: "~14 gün",
    drugCount: 4,
    drugs: [
      { name: "Humira 40 mg/0.8 ml SC Enjeksiyon", slug: "humira-40mg", form: "SC Enjeksiyon", strength: "40 mg/0,8 ml" },
      { name: "Hyrimoz 40 mg SC Enjeksiyon", slug: "hyrimoz-40mg", form: "SC Enjeksiyon", strength: "40 mg" },
    ],
  },
  {
    id: "warfarin",
    name: "Varfarin",
    latinName: "Warfarinum",
    pharmacologicalClass: "K Vitamini Antagonisti (Oral Antikoagülan)",
    atcCode: "B01AA03",
    mechanismOfAction:
      "K vitaminine bağımlı pıhtılaşma faktörlerinin (II, VII, IX, X) karaciğerde karboksilasyonunu inhibe eder. Protrombin zamanını (PT/INR) uzatır.",
    indications: [
      "Derin ven trombozu",
      "Pulmoner emboli",
      "Atrial fibrilasyon",
      "Mekanik kalp kapağı protezi",
      "Tromboembolik olayların tekrar önlenmesi",
    ],
    sideEffects: ["Kanama (major risk)", "Karaciğer hasarı", "Cilt nekrozu (nadir)", "Osteoporoz (uzun süreli)"],
    contraindications: ["Aktif kanama", "Yakın cerrahi", "Gebelik (1. ve 3. trimester)", "Şiddetli hipertansiyon"],
    halfLife: "36–42 saat",
    drugCount: 6,
    drugs: [
      { name: "Coumadin 5 mg Tablet", slug: "coumadin-5mg", form: "Tablet", strength: "5 mg" },
    ],
  },
];

export function searchIngredients(q: string): ActiveIngredient[] {
  const query = q.toLowerCase().trim();
  if (!query) return ACTIVE_INGREDIENTS;
  return ACTIVE_INGREDIENTS.filter(
    (i) =>
      i.name.toLowerCase().includes(query) ||
      i.latinName.toLowerCase().includes(query) ||
      i.pharmacologicalClass.toLowerCase().includes(query) ||
      i.atcCode.toLowerCase().includes(query)
  );
}
