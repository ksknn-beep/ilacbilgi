export interface DrugResult {
  id: string;
  name: string;
  genericName: string;
  manufacturer: string;
  atcCode: string;
  category: string;
  form: string;
  strength: string;
  status: "aktif" | "pasif" | "askıda";
  prescriptionType: "Normal" | "Kırmızı" | "Turuncu" | "Yeşil" | "Mor";
  sgk: boolean;
  price?: number;
  barcode: string;
  country: string;
  therapeuticClass: string;
}

export const SEARCH_RESULTS: DrugResult[] = [
  // ─── ANTİBİYOTİKLER ──────────────────────────────────────────
  { id: "augmentin-1000", name: "Augmentin 1000 mg Film Tablet", genericName: "Amoksisilin/Klavulanat", manufacturer: "GlaxoSmithKline", atcCode: "J01CR02", category: "Antibiyotik", form: "Film Tablet", strength: "875/125 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 89.50, barcode: "8699522090459", country: "İngiltere", therapeuticClass: "Beta-laktam" },
  { id: "augmentin-625", name: "Augmentin 625 mg Film Tablet", genericName: "Amoksisilin/Klavulanat", manufacturer: "GlaxoSmithKline", atcCode: "J01CR02", category: "Antibiyotik", form: "Film Tablet", strength: "500/125 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 64.20, barcode: "8699522090442", country: "İngiltere", therapeuticClass: "Beta-laktam" },
  { id: "augmentin-bd", name: "Augmentin BID 400/57 mg/5 mL Süspansiyon", genericName: "Amoksisilin/Klavulanat", manufacturer: "GlaxoSmithKline", atcCode: "J01CR02", category: "Antibiyotik", form: "Oral Süspansiyon", strength: "400/57 mg/5 mL", status: "aktif", prescriptionType: "Normal", sgk: true, price: 71.80, barcode: "8699522090466", country: "İngiltere", therapeuticClass: "Beta-laktam" },
  { id: "amoksiklav-1000", name: "Amoksiklav 1000 mg Tablet", genericName: "Amoksisilin/Klavulanat", manufacturer: "Sandoz İlaç", atcCode: "J01CR02", category: "Antibiyotik", form: "Film Tablet", strength: "875/125 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 52.40, barcode: "8699741030012", country: "Türkiye", therapeuticClass: "Beta-laktam" },
  { id: "clavulin-1000", name: "Clavulin 1000 mg Film Tablet", genericName: "Amoksisilin/Klavulanat", manufacturer: "Abdi İbrahim", atcCode: "J01CR02", category: "Antibiyotik", form: "Film Tablet", strength: "875/125 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 55.90, barcode: "8699514060218", country: "Türkiye", therapeuticClass: "Beta-laktam" },
  { id: "flemoxin-500", name: "Flemoxin Solutab 500 mg Tablet", genericName: "Amoksisilin", manufacturer: "Astellas Pharma", atcCode: "J01CA04", category: "Antibiyotik", form: "Eriyebilir Tablet", strength: "500 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 48.30, barcode: "8699584050023", country: "Hollanda", therapeuticClass: "Beta-laktam" },
  { id: "amoksil-500", name: "Amoksil 500 mg Kapsül", genericName: "Amoksisilin", manufacturer: "GlaxoSmithKline", atcCode: "J01CA04", category: "Antibiyotik", form: "Kapsül", strength: "500 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 38.60, barcode: "8699522010014", country: "İngiltere", therapeuticClass: "Beta-laktam" },
  { id: "ospamox-250", name: "Ospamox 250 mg/5 mL Süspansiyon", genericName: "Amoksisilin", manufacturer: "Sandoz İlaç", atcCode: "J01CA04", category: "Antibiyotik", form: "Oral Süspansiyon", strength: "250 mg/5 mL", status: "aktif", prescriptionType: "Normal", sgk: true, price: 32.10, barcode: "8699741010022", country: "Türkiye", therapeuticClass: "Beta-laktam" },
  { id: "duomox-1000", name: "Duomox 1000 mg Tablet", genericName: "Amoksisilin", manufacturer: "Astellas Pharma", atcCode: "J01CA04", category: "Antibiyotik", form: "Eriyebilir Tablet", strength: "1000 mg", status: "aktif", prescriptionType: "Normal", sgk: false, price: 67.40, barcode: "8699584060014", country: "Hollanda", therapeuticClass: "Beta-laktam" },
  { id: "ampiksid-500", name: "Ampiksid 500 mg Film Tablet", genericName: "Ampisilin/Sulbaktam", manufacturer: "Bilim İlaç", atcCode: "J01CR01", category: "Antibiyotik", form: "Film Tablet", strength: "500 mg", status: "pasif", prescriptionType: "Normal", sgk: false, price: 29.80, barcode: "8699536010011", country: "Türkiye", therapeuticClass: "Beta-laktam" },
  { id: "klaricid-500", name: "Klaricid 500 mg Film Tablet", genericName: "Klaritromisin", manufacturer: "AbbVie", atcCode: "J01FA09", category: "Antibiyotik", form: "Film Tablet", strength: "500 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 94.20, barcode: "8699521040015", country: "Almanya", therapeuticClass: "Makrolid" },
  { id: "ciprobay-500", name: "Ciprobay 500 mg Film Tablet", genericName: "Siprofloksasin", manufacturer: "Bayer", atcCode: "J01MA02", category: "Antibiyotik", form: "Film Tablet", strength: "500 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 76.50, barcode: "8699519090014", country: "Almanya", therapeuticClass: "Florokinolon" },
  { id: "levaquin-500", name: "Levaquin 500 mg Film Tablet", genericName: "Levofloksasin", manufacturer: "Janssen Cilag", atcCode: "J01MA12", category: "Antibiyotik", form: "Film Tablet", strength: "500 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 88.70, barcode: "8699505060017", country: "Belçika", therapeuticClass: "Florokinolon" },
  { id: "azithro-500", name: "Azithromycin 500 mg Film Tablet", genericName: "Azitromisin", manufacturer: "Pfizer", atcCode: "J01FA10", category: "Antibiyotik", form: "Film Tablet", strength: "500 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 57.30, barcode: "8699514080027", country: "Türkiye", therapeuticClass: "Makrolid" },
  { id: "sumamed-500", name: "Sumamed 500 mg Film Tablet", genericName: "Azitromisin", manufacturer: "Pliva", atcCode: "J01FA10", category: "Antibiyotik", form: "Film Tablet", strength: "500 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 61.80, barcode: "8699512050011", country: "Hırvatistan", therapeuticClass: "Makrolid" },
  { id: "unasyn-750", name: "Unasyn 750 mg Film Tablet", genericName: "Ampisilin/Sulbaktam", manufacturer: "Pfizer", atcCode: "J01CR01", category: "Antibiyotik", form: "Film Tablet", strength: "750 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 43.50, barcode: "8699514030024", country: "Türkiye", therapeuticClass: "Beta-laktam" },
  { id: "keflex-500", name: "Keflex 500 mg Kapsül", genericName: "Sefaleksin", manufacturer: "Flynn Pharma", atcCode: "J01DB01", category: "Antibiyotik", form: "Kapsül", strength: "500 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 36.40, barcode: "8699511010016", country: "İrlanda", therapeuticClass: "Sefalosporin" },
  { id: "zinnat-500", name: "Zinnat 500 mg Film Tablet", genericName: "Sefuroksim Aksetil", manufacturer: "GlaxoSmithKline", atcCode: "J01DC02", category: "Antibiyotik", form: "Film Tablet", strength: "500 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 84.60, barcode: "8699522020012", country: "İngiltere", therapeuticClass: "Sefalosporin" },
  { id: "doksisiklin-100", name: "Doksisiklin Abdi 100 mg Kapsül", genericName: "Doksisiklin Hiklat", manufacturer: "Abdi İbrahim", atcCode: "J01AA02", category: "Antibiyotik", form: "Kapsül", strength: "100 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 28.90, barcode: "8699514040011", country: "Türkiye", therapeuticClass: "Tetrasiklin" },
  { id: "flagyl-500", name: "Flagyl 500 mg Film Tablet", genericName: "Metronidazol", manufacturer: "Pfizer", atcCode: "J01XD01", category: "Antibiyotik", form: "Film Tablet", strength: "500 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 22.30, barcode: "8699514060010", country: "Türkiye", therapeuticClass: "Nitroimidazol" },

  // ─── ANALJEZİK / ANTİPİRETİK ─────────────────────────────────
  { id: "parol-500", name: "Parol 500 mg Film Tablet", genericName: "Parasetamol", manufacturer: "Atabay Kimya", atcCode: "N02BE01", category: "Analjezik", form: "Film Tablet", strength: "500 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 14.20, barcode: "8699514070019", country: "Türkiye", therapeuticClass: "Anilid" },
  { id: "panadol-500", name: "Panadol 500 mg Tablet", genericName: "Parasetamol", manufacturer: "GlaxoSmithKline", atcCode: "N02BE01", category: "Analjezik", form: "Tablet", strength: "500 mg", status: "aktif", prescriptionType: "Normal", sgk: false, price: 18.50, barcode: "8699522060010", country: "Türkiye", therapeuticClass: "Anilid" },
  { id: "nurofen-400", name: "Nurofen 400 mg Film Tablet", genericName: "İbuprofen", manufacturer: "Reckitt Benckiser", atcCode: "M01AE01", category: "Analjezik", form: "Film Tablet", strength: "400 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 28.70, barcode: "8699784050011", country: "Türkiye", therapeuticClass: "NSAİİ" },
  { id: "brufen-400", name: "Brufen 400 mg Film Tablet", genericName: "İbuprofen", manufacturer: "Abbott", atcCode: "M01AE01", category: "Analjezik", form: "Film Tablet", strength: "400 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 24.80, barcode: "8699521050012", country: "Türkiye", therapeuticClass: "NSAİİ" },
  { id: "voltaren-50", name: "Voltaren 50 mg Enterik Tablet", genericName: "Diklofenak Sodyum", manufacturer: "Novartis", atcCode: "M01AB05", category: "Analjezik", form: "Enterik Tablet", strength: "50 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 31.60, barcode: "8699506060015", country: "Türkiye", therapeuticClass: "NSAİİ" },
  { id: "arveles-25", name: "Arveles 25 mg Film Tablet", genericName: "Deksketoprofen Trometamol", manufacturer: "Menarini", atcCode: "M01AE17", category: "Analjezik", form: "Film Tablet", strength: "25 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 42.90, barcode: "8699547030013", country: "Türkiye", therapeuticClass: "NSAİİ" },
  { id: "celebrex-200", name: "Celebrex 200 mg Kapsül", genericName: "Selekoksib", manufacturer: "Pfizer", atcCode: "M01AH01", category: "Analjezik", form: "Kapsül", strength: "200 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 68.40, barcode: "8699514090012", country: "Türkiye", therapeuticClass: "COX-2 inhibitörü" },
  { id: "majezik-100", name: "Majezik 100 mg Film Tablet", genericName: "Flurbiprofen", manufacturer: "Abdi İbrahim", atcCode: "M01AE09", category: "Analjezik", form: "Film Tablet", strength: "100 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 19.80, barcode: "8699514050019", country: "Türkiye", therapeuticClass: "NSAİİ" },

  // ─── KARDİYOVASKÜLER ─────────────────────────────────────────
  { id: "coumadin-5mg", name: "Coumadin 5 mg Tablet", genericName: "Varfarin Sodyum", manufacturer: "Bristol-Myers Squibb", atcCode: "B01AA03", category: "Kardiyovasküler", form: "Tablet", strength: "5 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 24.60, barcode: "8699627010028", country: "Türkiye", therapeuticClass: "K vit. antagonisti" },
  { id: "xarelto-20", name: "Xarelto 20 mg Film Tablet", genericName: "Rivaroksaban", manufacturer: "Bayer", atcCode: "B01AF01", category: "Kardiyovasküler", form: "Film Tablet", strength: "20 mg", status: "aktif", prescriptionType: "Kırmızı", sgk: true, price: 148.90, barcode: "8699519210048", country: "Almanya", therapeuticClass: "Faktör Xa inhibitörü" },
  { id: "plavix-75", name: "Plavix 75 mg Film Tablet", genericName: "Klopidogrel Bisülfat", manufacturer: "Sanofi", atcCode: "B01AC04", category: "Kardiyovasküler", form: "Film Tablet", strength: "75 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 58.30, barcode: "8699508040016", country: "Türkiye", therapeuticClass: "Antiplatelet" },
  { id: "norvasc-5", name: "Norvasc 5 mg Tablet", genericName: "Amlodipin Besilat", manufacturer: "Pfizer", atcCode: "C08CA01", category: "Kardiyovasküler", form: "Tablet", strength: "5 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 36.80, barcode: "8699514050012", country: "Türkiye", therapeuticClass: "Kalsiyum kanal blokeri" },
  { id: "concor-5", name: "Concor 5 mg Film Tablet", genericName: "Bisoprolol Fumarat", manufacturer: "Merck", atcCode: "C07AB07", category: "Kardiyovasküler", form: "Film Tablet", strength: "5 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 29.40, barcode: "8699548050034", country: "Almanya", therapeuticClass: "Beta bloker" },
  { id: "enalapril-10", name: "Renitec 10 mg Tablet", genericName: "Enalapril Maleat", manufacturer: "MSD", atcCode: "C09AA02", category: "Kardiyovasküler", form: "Tablet", strength: "10 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 22.70, barcode: "8699550040013", country: "Hollanda", therapeuticClass: "ACE inhibitörü" },
  { id: "losartan-50", name: "Cozaar 50 mg Film Tablet", genericName: "Losartan Potasyum", manufacturer: "MSD", atcCode: "C09CA01", category: "Kardiyovasküler", form: "Film Tablet", strength: "50 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 34.50, barcode: "8699550060017", country: "Hollanda", therapeuticClass: "ARB" },
  { id: "amlodipine-10", name: "Amlovas 10 mg Tablet", genericName: "Amlodipin Besilat", manufacturer: "Abdi İbrahim", atcCode: "C08CA01", category: "Kardiyovasküler", form: "Tablet", strength: "10 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 19.80, barcode: "8699514060225", country: "Türkiye", therapeuticClass: "Kalsiyum kanal blokeri" },
  { id: "digoxin-025", name: "Digoxin 0,25 mg Tablet", genericName: "Digoksin", manufacturer: "Abdi İbrahim", atcCode: "C01AA05", category: "Kardiyovasküler", form: "Tablet", strength: "0,25 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 12.30, barcode: "8699514040028", country: "Türkiye", therapeuticClass: "Kardiyak glikozid" },
  { id: "furosemid-40", name: "Lasix 40 mg Tablet", genericName: "Furosemid", manufacturer: "Sanofi", atcCode: "C03CA01", category: "Kardiyovasküler", form: "Tablet", strength: "40 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 8.90, barcode: "8699508030015", country: "Türkiye", therapeuticClass: "Diüretik (lup)" },

  // ─── ANTİDİYABETİK ────────────────────────────────────────────
  { id: "glucophage-1000", name: "Glucophage 1000 mg Film Tablet", genericName: "Metformin HCl", manufacturer: "Merck", atcCode: "A10BA02", category: "Antidiyabetik", form: "Film Tablet", strength: "1000 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 38.40, barcode: "8699548030011", country: "Fransa", therapeuticClass: "Biguanid" },
  { id: "glucophage-500", name: "Glucophage 500 mg Film Tablet", genericName: "Metformin HCl", manufacturer: "Merck", atcCode: "A10BA02", category: "Antidiyabetik", form: "Film Tablet", strength: "500 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 24.80, barcode: "8699548030028", country: "Fransa", therapeuticClass: "Biguanid" },
  { id: "diamicron-30", name: "Diamicron MR 30 mg Tablet", genericName: "Gliklazid", manufacturer: "Les Laboratoires Servier", atcCode: "A10BB09", category: "Antidiyabetik", form: "Modifiye Salımlı Tablet", strength: "30 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 42.60, barcode: "8699545050019", country: "Fransa", therapeuticClass: "Sülfonilüre" },
  { id: "januvia-100", name: "Januvia 100 mg Film Tablet", genericName: "Sitagliptin Fosfat", manufacturer: "MSD", atcCode: "A10BH01", category: "Antidiyabetik", form: "Film Tablet", strength: "100 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 124.80, barcode: "8699550090014", country: "Hollanda", therapeuticClass: "DPP-4 inhibitörü" },
  { id: "jardiance-10", name: "Jardiance 10 mg Film Tablet", genericName: "Empagliflozin", manufacturer: "Boehringer Ingelheim / Eli Lilly", atcCode: "A10BK03", category: "Antidiyabetik", form: "Film Tablet", strength: "10 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 198.50, barcode: "8699517200012", country: "Almanya", therapeuticClass: "SGLT-2 inhibitörü" },
  { id: "lantus-solostar", name: "Lantus SoloStar 100 IU/mL Kalem", genericName: "İnsülin Glarjin", manufacturer: "Sanofi", atcCode: "A10AE04", category: "Antidiyabetik", form: "SC İnjeksiyon (Kalem)", strength: "100 IU/mL", status: "aktif", prescriptionType: "Yeşil", sgk: true, price: 164.30, barcode: "8699508080015", country: "Türkiye", therapeuticClass: "Bazal insülin" },
  { id: "novorapid-penfill", name: "NovoRapid PenFill 100 IU/mL", genericName: "İnsülin Aspart", manufacturer: "Novo Nordisk", atcCode: "A10AB05", category: "Antidiyabetik", form: "SC İnjeksiyon (Kartuş)", strength: "100 IU/mL", status: "aktif", prescriptionType: "Yeşil", sgk: true, price: 142.60, barcode: "8699549020015", country: "Danimarka", therapeuticClass: "Hızlı etkili insülin" },
  { id: "ozempic-05", name: "Ozempic 0,5 mg/doz İnjeksiyon Kalemi", genericName: "Semaglutid", manufacturer: "Novo Nordisk", atcCode: "A10BJ06", category: "Antidiyabetik", form: "SC İnjeksiyon (Kalem)", strength: "0,5 mg/doz", status: "aktif", prescriptionType: "Kırmızı", sgk: true, price: 387.40, barcode: "8699549040011", country: "Danimarka", therapeuticClass: "GLP-1 reseptör agonisti" },

  // ─── LİPİD DÜŞÜRÜCÜ ──────────────────────────────────────────
  { id: "lipitor-20", name: "Lipitor 20 mg Film Tablet", genericName: "Atorvastatin Kalsiyum", manufacturer: "Pfizer", atcCode: "C10AA05", category: "Lipid Düşürücü", form: "Film Tablet", strength: "20 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 48.90, barcode: "8699514180034", country: "İrlanda", therapeuticClass: "Statin" },
  { id: "lipitor-40", name: "Lipitor 40 mg Film Tablet", genericName: "Atorvastatin Kalsiyum", manufacturer: "Pfizer", atcCode: "C10AA05", category: "Lipid Düşürücü", form: "Film Tablet", strength: "40 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 68.40, barcode: "8699514180041", country: "İrlanda", therapeuticClass: "Statin" },
  { id: "crestor-10", name: "Crestor 10 mg Film Tablet", genericName: "Rozuvastatin Kalsiyum", manufacturer: "AstraZeneca", atcCode: "C10AA07", category: "Lipid Düşürücü", form: "Film Tablet", strength: "10 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 56.70, barcode: "8699521090017", country: "İsveç", therapeuticClass: "Statin" },
  { id: "zocor-20", name: "Zocor 20 mg Film Tablet", genericName: "Simvastatin", manufacturer: "MSD", atcCode: "C10AA01", category: "Lipid Düşürücü", form: "Film Tablet", strength: "20 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 22.10, barcode: "8699550070012", country: "Hollanda", therapeuticClass: "Statin" },
  { id: "tricor-145", name: "Tricor 145 mg Film Tablet", genericName: "Fenofibrat", manufacturer: "Solvay İlaç", atcCode: "C10AB05", category: "Lipid Düşürücü", form: "Film Tablet", strength: "145 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 48.30, barcode: "8699545070010", country: "Almanya", therapeuticClass: "Fibrat" },

  // ─── GASTROİNTESTİNAL ─────────────────────────────────────────
  { id: "nexium-40", name: "Nexium 40 mg Enterik Kaplı Tablet", genericName: "Esomeprazol Magnezyum", manufacturer: "AstraZeneca", atcCode: "A02BC05", category: "Gastrointestinal", form: "Enterik Kaplı Tablet", strength: "40 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 72.30, barcode: "8699521080034", country: "İsveç", therapeuticClass: "PPI" },
  { id: "nexium-20", name: "Nexium 20 mg Enterik Kaplı Tablet", genericName: "Esomeprazol Magnezyum", manufacturer: "AstraZeneca", atcCode: "A02BC05", category: "Gastrointestinal", form: "Enterik Kaplı Tablet", strength: "20 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 54.80, barcode: "8699521080027", country: "İsveç", therapeuticClass: "PPI" },
  { id: "losec-20", name: "Losec 20 mg Enterik Kaplı Kapsül", genericName: "Omeprazol", manufacturer: "AstraZeneca", atcCode: "A02BC01", category: "Gastrointestinal", form: "Enterik Kaplı Kapsül", strength: "20 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 38.40, barcode: "8699521070019", country: "İsveç", therapeuticClass: "PPI" },
  { id: "controloc-40", name: "Controloc 40 mg Enterik Kaplı Tablet", genericName: "Pantoprazol Sodyum", manufacturer: "Takeda", atcCode: "A02BC02", category: "Gastrointestinal", form: "Enterik Kaplı Tablet", strength: "40 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 44.60, barcode: "8699512030018", country: "Türkiye", therapeuticClass: "PPI" },
  { id: "motilium-10", name: "Motilium 10 mg Film Tablet", genericName: "Domperidon Maleat", manufacturer: "Janssen Cilag", atcCode: "A03FA03", category: "Gastrointestinal", form: "Film Tablet", strength: "10 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 26.90, barcode: "8699505010013", country: "Belçika", therapeuticClass: "Prokinetik" },
  { id: "duphalac-667", name: "Duphalac 667 mg/mL Oral Solüsyon", genericName: "Laktuloz", manufacturer: "Abbott", atcCode: "A06AD11", category: "Gastrointestinal", form: "Oral Solüsyon", strength: "667 mg/mL", status: "aktif", prescriptionType: "Normal", sgk: true, price: 34.20, barcode: "8699521020018", country: "Türkiye", therapeuticClass: "Laksatif" },

  // ─── SOLUNUM SİSTEMİ ──────────────────────────────────────────
  { id: "spiriva-18mcg", name: "Spiriva 18 mcg İnhalasyon Kapsülü", genericName: "Tiotropyum Bromür", manufacturer: "Boehringer Ingelheim", atcCode: "R03BB04", category: "Solunum", form: "İnhalasyon Kapsülü", strength: "18 mcg", status: "aktif", prescriptionType: "Kırmızı", sgk: true, price: 184.50, barcode: "8699517190012", country: "Almanya", therapeuticClass: "LAMA" },
  { id: "ventolin-inhaler", name: "Ventolin İnhaler 100 mcg/doz", genericName: "Salbutamol Sülfat", manufacturer: "GlaxoSmithKline", atcCode: "R03AC02", category: "Solunum", form: "Basınçlı Doz İnhaler", strength: "100 mcg/doz", status: "aktif", prescriptionType: "Normal", sgk: true, price: 42.80, barcode: "8699522010045", country: "İspanya", therapeuticClass: "KEBA" },
  { id: "seretide-250", name: "Seretide Diskus 250/50 mcg/doz", genericName: "Salmeterol/Flutikason", manufacturer: "GlaxoSmithKline", atcCode: "R03AK06", category: "Solunum", form: "Kuru Toz İnhaler", strength: "250/50 mcg/doz", status: "aktif", prescriptionType: "Normal", sgk: true, price: 148.70, barcode: "8699522030015", country: "İspanya", therapeuticClass: "LABA+ICS" },
  { id: "symbicort-320", name: "Symbicort Turbuhaler 320/9 mcg/doz", genericName: "Budesonid/Formoterol", manufacturer: "AstraZeneca", atcCode: "R03AK07", category: "Solunum", form: "Kuru Toz İnhaler", strength: "320/9 mcg/doz", status: "aktif", prescriptionType: "Normal", sgk: true, price: 164.30, barcode: "8699521110016", country: "İsveç", therapeuticClass: "LABA+ICS" },
  { id: "singlair-10", name: "Singulair 10 mg Film Tablet", genericName: "Montelukast Sodyum", manufacturer: "MSD", atcCode: "R03DC03", category: "Solunum", form: "Film Tablet", strength: "10 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 58.90, barcode: "8699550080013", country: "Türkiye", therapeuticClass: "Lökotrien antagonisti" },

  // ─── BİYOLOJİK / İMMÜNOSÜPRESAN ─────────────────────────────
  { id: "humira-40mg", name: "Humira 40 mg/0,8 mL Enjeksiyon Kalemi", genericName: "Adalimumab", manufacturer: "AbbVie", atcCode: "L04AB04", category: "Biyolojik", form: "Enjeksiyon Kalemi", strength: "40 mg/0,8 mL", status: "aktif", prescriptionType: "Mor", sgk: true, price: 2840.50, barcode: "8699521180046", country: "Almanya", therapeuticClass: "TNF-α inhibitörü" },
  { id: "enbrel-50", name: "Enbrel 50 mg/mL Enjeksiyonluk Çözelti", genericName: "Etanersept", manufacturer: "Pfizer / Wyeth", atcCode: "L04AB01", category: "Biyolojik", form: "SC Enjeksiyon", strength: "50 mg/mL", status: "aktif", prescriptionType: "Mor", sgk: true, price: 2640.80, barcode: "8699514150014", country: "Türkiye", therapeuticClass: "TNF-α inhibitörü" },
  { id: "remicade-100", name: "Remicade 100 mg IV İnfüzyon", genericName: "İnfliksimab", manufacturer: "Janssen Cilag", atcCode: "L04AB02", category: "Biyolojik", form: "IV İnfüzyon", strength: "100 mg", status: "aktif", prescriptionType: "Mor", sgk: true, price: 3280.40, barcode: "8699505130011", country: "ABD", therapeuticClass: "TNF-α inhibitörü" },
  { id: "mabthera-500", name: "MabThera 500 mg IV İnfüzyon", genericName: "Rituximab", manufacturer: "Roche", atcCode: "L01XC02", category: "Biyolojik", form: "IV İnfüzyon Konsantresi", strength: "500 mg/50 mL", status: "aktif", prescriptionType: "Mor", sgk: true, price: 4820.60, barcode: "8699513100011", country: "İsviçre", therapeuticClass: "Anti-CD20 monoklonal antikor" },
  { id: "prograf-1mg", name: "Prograf 1 mg Kapsül", genericName: "Takrolimus", manufacturer: "Astellas Pharma", atcCode: "L04AD02", category: "Biyolojik", form: "Kapsül", strength: "1 mg", status: "aktif", prescriptionType: "Mor", sgk: true, price: 186.40, barcode: "8699584020016", country: "İrlanda", therapeuticClass: "Kalsinörin inhibitörü" },

  // ─── SİNİR SİSTEMİ ───────────────────────────────────────────
  { id: "lyrica-75", name: "Lyrica 75 mg Kapsül", genericName: "Pregabalin", manufacturer: "Pfizer", atcCode: "N03AX16", category: "Nöroloji", form: "Kapsül", strength: "75 mg", status: "aktif", prescriptionType: "Turuncu", sgk: true, price: 84.60, barcode: "8699514160011", country: "İrlanda", therapeuticClass: "Antikonvülzan / Nöropatik ağrı" },
  { id: "neurontin-300", name: "Neurontin 300 mg Kapsül", genericName: "Gabapentin", manufacturer: "Pfizer", atcCode: "N03AX12", category: "Nöroloji", form: "Kapsül", strength: "300 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 48.30, barcode: "8699514120013", country: "İrlanda", therapeuticClass: "Antikonvülzan" },
  { id: "dilantin-100", name: "Dilantin 100 mg Kapsül", genericName: "Fenitoin Sodyum", manufacturer: "Pfizer", atcCode: "N03AB02", category: "Nöroloji", form: "Kapsül", strength: "100 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 18.90, barcode: "8699514030011", country: "Türkiye", therapeuticClass: "Antikonvülzan" },
  { id: "tegretol-200", name: "Tegretol 200 mg Tablet", genericName: "Karbamazepin", manufacturer: "Novartis", atcCode: "N03AF01", category: "Nöroloji", form: "Tablet", strength: "200 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 24.40, barcode: "8699506040012", country: "Türkiye", therapeuticClass: "Antikonvülzan" },
  { id: "cipralex-10", name: "Cipralex 10 mg Film Tablet", genericName: "Essitalopram Oksalat", manufacturer: "Lundbeck", atcCode: "N06AB10", category: "Psikiyatri", form: "Film Tablet", strength: "10 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 68.40, barcode: "8699524020015", country: "Danimarka", therapeuticClass: "SSRI" },
  { id: "prozac-20", name: "Prozac 20 mg Kapsül", genericName: "Fluoksetin HCl", manufacturer: "Eli Lilly", atcCode: "N06AB03", category: "Psikiyatri", form: "Kapsül", strength: "20 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 42.80, barcode: "8699526030014", country: "Türkiye", therapeuticClass: "SSRI" },
  { id: "risperdal-1", name: "Risperdal 1 mg Film Tablet", genericName: "Risperidon", manufacturer: "Janssen Cilag", atcCode: "N05AX08", category: "Psikiyatri", form: "Film Tablet", strength: "1 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 56.70, barcode: "8699505050013", country: "Belçika", therapeuticClass: "Atipik antipsikotik" },

  // ─── HORMONİK / ENDOKRİN ────────────────────────────────────
  { id: "deltacortril-5", name: "Deltacortril 5 mg Enterik Kaplı Tablet", genericName: "Prednizolon", manufacturer: "Pfizer", atcCode: "H02AB06", category: "Hormonal", form: "Enterik Kaplı Tablet", strength: "5 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 18.40, barcode: "8699514020046", country: "Türkiye", therapeuticClass: "Kortikosteroid" },
  { id: "euthyrox-100", name: "Euthyrox 100 mcg Tablet", genericName: "Levotiroksin Sodyum", manufacturer: "Merck", atcCode: "H03AA01", category: "Hormonal", form: "Tablet", strength: "100 mcg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 32.60, barcode: "8699548060016", country: "Almanya", therapeuticClass: "Tiroid hormonu" },
  { id: "eltroxin-100", name: "Eltroxin 100 mcg Tablet", genericName: "Levotiroksin Sodyum", manufacturer: "GlaxoSmithKline", atcCode: "H03AA01", category: "Hormonal", form: "Tablet", strength: "100 mcg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 28.90, barcode: "8699522110018", country: "Türkiye", therapeuticClass: "Tiroid hormonu" },
  { id: "androcur-50", name: "Androcur 50 mg Tablet", genericName: "Siproteron Asetat", manufacturer: "Bayer", atcCode: "G03HA01", category: "Hormonal", form: "Tablet", strength: "50 mg", status: "aktif", prescriptionType: "Kırmızı", sgk: true, price: 148.60, barcode: "8699519150016", country: "Almanya", therapeuticClass: "Antiandrojen" },

  // ─── ONKOLOJİ ────────────────────────────────────────────────
  { id: "gleevec-400", name: "Gleevec 400 mg Film Tablet", genericName: "İmatinib Mezilat", manufacturer: "Novartis", atcCode: "L01EA01", category: "Onkoloji", form: "Film Tablet", strength: "400 mg", status: "aktif", prescriptionType: "Mor", sgk: true, price: 8640.30, barcode: "8699506100012", country: "İsviçre", therapeuticClass: "Tirozin kinaz inhibitörü" },
  { id: "zometa-4mg", name: "Zometa 4 mg IV İnfüzyon", genericName: "Zoledronik Asit", manufacturer: "Novartis", atcCode: "M05BA08", category: "Onkoloji", form: "IV İnfüzyon", strength: "4 mg/100 mL", status: "aktif", prescriptionType: "Mor", sgk: true, price: 486.80, barcode: "8699506110014", country: "İsviçre", therapeuticClass: "Bifosfonat" },

  // ─── ÜROLOJİ ─────────────────────────────────────────────────
  { id: "flomax-04", name: "Flomax 0,4 mg Uzatılmış Salımlı Kapsül", genericName: "Tamsulosin HCl", manufacturer: "Astellas Pharma", atcCode: "G04CA02", category: "Üroloji", form: "Uzatılmış Salımlı Kapsül", strength: "0,4 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 58.40, barcode: "8699584070013", country: "Hollanda", therapeuticClass: "Alfa-1 bloker" },
  { id: "proscar-5", name: "Proscar 5 mg Tablet", genericName: "Finasterid", manufacturer: "MSD", atcCode: "G04CB01", category: "Üroloji", form: "Tablet", strength: "5 mg", status: "aktif", prescriptionType: "Normal", sgk: true, price: 74.30, barcode: "8699550050011", country: "Hollanda", therapeuticClass: "5-alfa redüktaz inhibitörü" },
  { id: "cialis-20", name: "Cialis 20 mg Film Tablet", genericName: "Tadalafil", manufacturer: "Eli Lilly", atcCode: "G04BE08", category: "Üroloji", form: "Film Tablet", strength: "20 mg", status: "aktif", prescriptionType: "Normal", sgk: false, price: 168.40, barcode: "8699526060011", country: "Fransa", therapeuticClass: "PDE-5 inhibitörü" },

  // ─── DERMATOLOJİ ─────────────────────────────────────────────
  { id: "roaccutane-20", name: "Roaccutane 20 mg Yumuşak Kapsül", genericName: "İzotretinoin", manufacturer: "Roche", atcCode: "D10BA01", category: "Dermatoloji", form: "Yumuşak Kapsül", strength: "20 mg", status: "aktif", prescriptionType: "Kırmızı", sgk: false, price: 284.60, barcode: "8699513060014", country: "İsviçre", therapeuticClass: "Retinoid" },
  { id: "elidel-1", name: "Elidel %1 Krem", genericName: "Pimekrolimus", manufacturer: "Novartis", atcCode: "D11AH02", category: "Dermatoloji", form: "Krem", strength: "%1", status: "aktif", prescriptionType: "Normal", sgk: true, price: 84.60, barcode: "8699506070017", country: "İsviçre", therapeuticClass: "Kalsinörin inhibitörü (topikal)" },
];

export const CATEGORIES = ["Tümü", "Antibiyotik", "Analjezik", "Kardiyovasküler", "Antidiyabetik", "Lipid Düşürücü", "Gastrointestinal", "Solunum", "Biyolojik", "Nöroloji", "Psikiyatri", "Hormonal", "Onkoloji", "Üroloji", "Dermatoloji"];

export const FORMS = ["Tümü", "Film Tablet", "Tablet", "Kapsül", "Oral Süspansiyon", "Basınçlı Doz İnhaler", "Kuru Toz İnhaler", "İnhalasyon Kapsülü", "SC Enjeksiyon", "IV İnfüzyon", "Enterik Kaplı Tablet", "Uzatılmış Salımlı Kapsül", "Krem", "Yumuşak Kapsül"];

export const MANUFACTURERS = ["Tümü", "GlaxoSmithKline", "Pfizer", "Bayer", "Novartis", "AstraZeneca", "MSD", "Sanofi", "Merck", "Abdi İbrahim", "Atabay Kimya", "AbbVie", "Roche", "Janssen Cilag", "Boehringer Ingelheim", "Novo Nordisk", "Eli Lilly", "Astellas Pharma", "Reckitt Benckiser", "Bristol-Myers Squibb", "Abbott", "Sandoz İlaç", "Lundbeck"];

export const COUNTRIES = ["Tümü", "Türkiye", "Almanya", "İngiltere", "Fransa", "İsveç", "Hollanda", "İrlanda", "İspanya", "ABD", "Belçika", "Hırvatistan", "Danimarka", "İsviçre"];

export interface Filters {
  category: string;
  form: string;
  manufacturer: string;
  country: string;
  sgkOnly: boolean;
  activeOnly: boolean;
  prescriptionType: string;
}

export const DEFAULT_FILTERS: Filters = {
  category: "Tümü",
  form: "Tümü",
  manufacturer: "Tümü",
  country: "Tümü",
  sgkOnly: false,
  activeOnly: false,
  prescriptionType: "Tümü",
};

export type SortOption = "relevance" | "name" | "price-asc" | "price-desc" | "manufacturer";

export function applyFilters(
  results: DrugResult[],
  filters: Filters,
  sort: SortOption = "relevance"
) {
  let filtered = [...results];

  if (filters.category !== "Tümü") {
    filtered = filtered.filter((d) => d.category === filters.category);
  }

  if (filters.form !== "Tümü") {
    filtered = filtered.filter((d) => d.form.toLowerCase().includes(filters.form.toLowerCase()));
  }

  if (filters.manufacturer !== "Tümü") {
    filtered = filtered.filter((d) =>
      d.manufacturer.toLowerCase().includes(filters.manufacturer.toLowerCase())
    );
  }

  if (filters.country !== "Tümü") {
    filtered = filtered.filter((d) => d.country === filters.country);
  }

  if (filters.sgkOnly) {
    filtered = filtered.filter((d) => d.sgk);
  }

  if (filters.activeOnly) {
    filtered = filtered.filter((d) => d.status === "aktif");
  }

  if (filters.prescriptionType !== "Tümü") {
    filtered = filtered.filter((d) => d.prescriptionType === filters.prescriptionType);
  }

  if (sort === "name") {
    filtered.sort((a, b) => a.name.localeCompare(b.name, "tr"));
  } else if (sort === "price-asc") {
    filtered.sort((a, b) => (a.price ?? 0) - (b.price ?? 0));
  } else if (sort === "price-desc") {
    filtered.sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
  } else if (sort === "manufacturer") {
    filtered.sort((a, b) => a.manufacturer.localeCompare(b.manufacturer, "tr"));
  }

  return filtered;
}
