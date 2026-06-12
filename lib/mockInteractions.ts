export type RiskLevel = "X" | "D" | "C" | "B" | "A";

export interface Interaction {
  id: string;
  drug1: string;
  drug2: string;
  level: RiskLevel;
  summary: string;
  mechanism: string;
  clinicalEffect: string;
  management: string;
  onset: "hızlı" | "yavaş" | "değişken";
  severity: "hafif" | "orta" | "ciddi" | "çok ciddi";
  documentation: "mükemmel" | "iyi" | "orta" | "zayıf";
  references: string[];
}

export const DRUG_LIST = [
  "Augmentin (Amoksisilin/Klavulanat)",
  "Varfarin (Coumadin)",
  "Metformin (Glucophage)",
  "Losartan (Cozaar)",
  "Atorvastatin (Lipitor)",
  "Omeprazol (Losec)",
  "Metotreksat",
  "Allopurinol",
  "Aspirin",
  "Ibuprofen",
  "Amlodipin",
  "Metoprolol",
  "Levotiroksin",
  "Sertralin",
  "Parasetamol",
  "Siprofloksasin",
  "Klaritromisin",
  "Flukonazol",
  "Digoksin",
  "Furosemid",
];

export const INTERACTIONS: Interaction[] = [
  {
    id: "warfarin-augmentin",
    drug1: "Varfarin (Coumadin)",
    drug2: "Augmentin (Amoksisilin/Klavulanat)",
    level: "D",
    summary: "Antikoagülan etki artabilir, kanama riski yükselir",
    mechanism: "Amoksisilin bağırsak florasını bozarak K vitamini sentezini azaltır; bu da varfarinin antikoagülan etkisini potansiyalize eder.",
    clinicalEffect: "INR değerinde beklenmedik yükselme, deri altı kanama, burun kanaması, gastrointestinal kanama. Ciddi vakalarda intrakraniyal kanama riski.",
    management: "Antibiyotik tedavisi süresince ve bitiminden 3-5 gün sonrasına kadar INR'yi yakın takip edin. Gerekirse varfarin dozunu azaltın. Kanama belirtileri konusunda hastayı uyarın.",
    onset: "yavaş",
    severity: "ciddi",
    documentation: "iyi",
    references: ["Holbrook AM et al. Arch Intern Med 2005", "TİTCK Farmakovijilans Veritabanı 2023"],
  },
  {
    id: "warfarin-aspirin",
    drug1: "Varfarin (Coumadin)",
    drug2: "Aspirin",
    level: "X",
    summary: "Kombine kullanım kontrendikedir — kanama riski kritik düzeyde artar",
    mechanism: "Aspirin trombosit agregasyonunu geri dönüşümsüz inhibe eder ve gastrointestinal mukozayı hasarlar; varfarin ile birlikte kullanımda kanama riski sinerjistik biçimde artar.",
    clinicalEffect: "Major kanama olayları (GI kanama, intrakraniyal kanama), trombositopeni. Klinik çalışmalarda kanama riski 3-4 kat artmış olarak bildirilmiştir.",
    management: "Rutin birlikte kullanımdan kaçının. Kardiyovasküler endikasyon varsa kardiyolog gözetiminde düşük doz aspirin (75-100 mg) değerlendirilebilir; bu durumda çok yakın klinik ve laboratuvar takibi şarttır.",
    onset: "hızlı",
    severity: "çok ciddi",
    documentation: "mükemmel",
    references: ["Larson RJ et al. Ann Pharmacother 2004", "ESC Atrial Fibrillation Guidelines 2020"],
  },
  {
    id: "metformin-ibuprofen",
    drug1: "Metformin (Glucophage)",
    drug2: "Ibuprofen",
    level: "C",
    summary: "NSAİİ'ler renal perfüzyonu azaltarak laktik asidoz riskini artırabilir",
    mechanism: "İbuprofen prostaglandin sentezini inhibe ederek renal kan akımını azaltır. Metforminin renal klirensi düşer ve plazma düzeyleri yükselir; bu da laktik asidoz riskini artırır.",
    clinicalEffect: "Metformin birikmesi, laktik asidoz (nadir ama potansiyel olarak fatal), renal fonksiyon bozukluğu, kan şekeri kontrolünün bozulması.",
    management: "Kısa süreli kullanımda renal fonksiyonu izleyin. Kronik NSAİİ kullanımı gerekiyorsa metformin dozunun azaltılması veya alternatif analjezik (parasetamol) düşünülmesi önerilir. Dehidrasyon riskinden kaçının.",
    onset: "değişken",
    severity: "orta",
    documentation: "orta",
    references: ["DeFronzo RA et al. Diabetes Care 2016", "Türk Diyabet Cemiyeti Kılavuzu 2022"],
  },
  {
    id: "atorvastatin-klaritro",
    drug1: "Atorvastatin (Lipitor)",
    drug2: "Klaritromisin",
    level: "D",
    summary: "Statin kan düzeyleri belirgin artar, miyopati riski yükselir",
    mechanism: "Klaritromisin güçlü bir CYP3A4 inhibitörüdür. Atorvastatinin CYP3A4 aracılı metabolizmasını inhibe ederek sistemik maruziyeti 4-8 kat artırabilir.",
    clinicalEffect: "Miyalji, miyopati, rabdomiyoliz (nadir). Kreatin kinaz yükselmesi, böbrek yetmezliği (miyoglobinüri). Karaciğer enzim yükselmesi.",
    management: "Klaritromisin tedavisi süresince atorvastatini geçici olarak kesin veya mümkün olan en düşük doza azaltın. Alternatif olarak CYP3A4 ile metabolize olmayan pravastatin veya rosuvastatin düşünün. Kas ağrısı belirtilerini izleyin.",
    onset: "değişken",
    severity: "ciddi",
    documentation: "iyi",
    references: ["Jacobson TA. Am J Cardiol 2004", "EMA Atorvastatin SPC 2023"],
  },
  {
    id: "losartan-ibuprofen",
    drug1: "Losartan (Cozaar)",
    drug2: "Ibuprofen",
    level: "C",
    summary: "NSAİİ'ler antihipertansif etkiyi azaltabilir, renal toksisite riski artar",
    mechanism: "NSAİİ'ler prostaglandin sentezini inhibe ederek sodyum tutulumuna ve vazokonstrüksiyona yol açar; bu da ARB'nin antihipertansif etkisini antagonize eder.",
    clinicalEffect: "Kan basıncının yükselmesi, hipertansif kriz riski, akut böbrek hasarı (özellikle yaşlı ve dehidrate hastalarda), hiperkalemi.",
    management: "Kombine kullanımdan mümkün olduğunca kaçının. Zorunluysa kan basıncı ve renal fonksiyonları yakın izleyin. Parasetamol tercih edilebilir alternatiftir.",
    onset: "değişken",
    severity: "orta",
    documentation: "iyi",
    references: ["Fournier JP et al. BMJ 2012", "ESH/ESC Hipertansiyon Kılavuzu 2023"],
  },
  {
    id: "sertralin-ibuprofen",
    drug1: "Sertralin",
    drug2: "Aspirin",
    level: "C",
    summary: "SSRI + NSAİİ kombinasyonu gastrointestinal kanama riskini artırır",
    mechanism: "SSRI'lar trombosit serotonin alımını bloke ederek trombosit fonksiyonunu bozar. Aspirin ile sinerjistik etki GI kanama riskini 3-15 kat artırabilir.",
    clinicalEffect: "Üst gastrointestinal kanama (özellikle peptik ülser zemininde), hematemez, melena. Risk yaş, H. pylori enfeksiyonu ve önceki GI problemlerle artar.",
    management: "Kombine kullanım gerekiyorsa proton pompa inhibitörü (PPI) profilaksisi eklemeyi değerlendirin. Olası GI kanama belirtileri (dışkı rengi değişikliği, karın ağrısı) konusunda hastayı bilgilendirin.",
    onset: "değişken",
    severity: "ciddi",
    documentation: "iyi",
    references: ["de Abajo FJ et al. Lancet 1999", "Türk Gastroenteroloji Derneği 2022"],
  },
  {
    id: "digoksin-furosemid",
    drug1: "Digoksin",
    drug2: "Furosemid",
    level: "C",
    summary: "Furosemid kaynaklı hipokalemi dijital toksisitesini artırabilir",
    mechanism: "Furosemid potasyum kaybına yol açar. Hipokalemi, Na+/K+-ATPaz pompasına digoksinin bağlanmasını artırarak terapötik pencereyi daraltır ve toksisite riskini yükseltir.",
    clinicalEffect: "Bulantı, kusma, bradikardi, AV blok, ventriküler aritmiler (dijital toksisitesi bulguları). EKG'de karakteristik ST-T değişiklikleri.",
    management: "Serum potasyumunu 4.0-5.0 mEq/L arasında tutun. Digoksin serum düzeyini izleyin. Potasyum takviyesi veya potasyum tutucu diüretik eklemeyi değerlendirin.",
    onset: "değişken",
    severity: "ciddi",
    documentation: "mükemmel",
    references: ["Haas GJ. J Card Fail 2014", "ESC Kalp Yetmezliği Kılavuzu 2021"],
  },
  {
    id: "metotreksat-augmentin",
    drug1: "Metotreksat",
    drug2: "Augmentin (Amoksisilin/Klavulanat)",
    level: "D",
    summary: "Metotreksatın renal atılımı azalarak toksisite riski artar",
    mechanism: "Amoksisilin, metotreksatın renal tübüler sekresyonunu inhibe eder. Metotreksat plazma konsantrasyonu yükselir ve yarı ömrü uzar.",
    clinicalEffect: "Metotreksat toksisitesi: kemik iliği supresyonu, mukozit, hepatotoksisite, nefrotoksisite. Haftalık düşük doz kullanımda bile ciddi yan etkiler bildirilmiştir.",
    management: "Kombine kullanımdan kaçının. Zorunluysa metotreksat dozunu azaltın, tam kan sayımı ve karaciğer/böbrek fonksiyonlarını yakın takip edin. Lökovorin (folinik asit) ile profilaksisi değerlendirilebilir.",
    onset: "yavaş",
    severity: "çok ciddi",
    documentation: "iyi",
    references: ["Ronchera CL et al. Ann Pharmacother 1993", "EULAR Metotreksat Kılavuzu 2020"],
  },
];

export function checkInteractions(drugs: string[]): Interaction[] {
  if (drugs.length < 2) return [];
  const results: Interaction[] = [];
  for (let i = 0; i < drugs.length; i++) {
    for (let j = i + 1; j < drugs.length; j++) {
      const match = INTERACTIONS.find(
        (ix) =>
          (ix.drug1 === drugs[i] && ix.drug2 === drugs[j]) ||
          (ix.drug1 === drugs[j] && ix.drug2 === drugs[i])
      );
      if (match) results.push(match);
    }
  }
  return results;
}

export const RISK_META: Record<RiskLevel, { label: string; color: string; bg: string; border: string; description: string }> = {
  X: {
    label: "X — Kontrendike",
    color: "#7B0D1E",
    bg: "#FEE9E9",
    border: "#F5B7B1",
    description: "Kombine kullanım kontrendikedir. Zararlı etkiler faydadan ağır basar.",
  },
  D: {
    label: "D — Kombinasyondan Kaçın",
    color: "#C0392B",
    bg: "#FEF0EE",
    border: "#F5B7B1",
    description: "Zararlı etkileşim kanıtlanmıştır. Kombinasyondan kaçınılmalı, zorunluysa yakın izlem gerekir.",
  },
  C: {
    label: "C — İzleme Gerekli",
    color: "#D35400",
    bg: "#FEF3E2",
    border: "#FAD7A0",
    description: "Etkileşim mevcuttur ancak tedavi değiştirilebilir veya izlenebilir. Risk-fayda değerlendirmesi yapın.",
  },
  B: {
    label: "B — Minimal Risk",
    color: "#1A7A5E",
    bg: "#E3F5EF",
    border: "#A9DFBF",
    description: "Etkileşim olasılığı düşük veya klinik önemi sınırlı. Standart izlem yeterlidir.",
  },
  A: {
    label: "A — Etkileşim Yok",
    color: "#1E7A1E",
    bg: "#EAF5EA",
    border: "#B8E0B8",
    description: "Klinik olarak anlamlı bir etkileşim beklenmez.",
  },
};
