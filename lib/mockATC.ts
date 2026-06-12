export interface ATCNode {
  code: string;
  name: string;
  level: 1 | 2 | 3 | 4 | 5;
  parent?: string;
  drugCount: number;
  description?: string;
  children?: string[];
}

export const ATC_TREE: ATCNode[] = [
  // Level 1 — Anatomical groups
  { code: "A", name: "Sindirim Sistemi ve Metabolizma", level: 1, drugCount: 1240, children: ["A01", "A02", "A10"] },
  { code: "B", name: "Kan ve Kan Yapıcı Organlar", level: 1, drugCount: 380, children: ["B01", "B02", "B03"] },
  { code: "C", name: "Kardiyovasküler Sistem", level: 1, drugCount: 920, children: ["C01", "C07", "C09", "C10"] },
  { code: "J", name: "Enfeksiyonlara Karşı Sistemik İlaçlar", level: 1, drugCount: 1100, children: ["J01", "J02", "J05"] },
  { code: "L", name: "Antineoplastik ve İmmünmodülatör Ajanlar", level: 1, drugCount: 640, children: ["L01", "L04"] },
  { code: "M", name: "Kas-İskelet Sistemi", level: 1, drugCount: 510, children: ["M01", "M03", "M05"] },
  { code: "N", name: "Sinir Sistemi", level: 1, drugCount: 870, children: ["N02", "N05", "N06"] },
  { code: "R", name: "Solunum Sistemi", level: 1, drugCount: 430, children: ["R01", "R03", "R05"] },

  // Level 2
  { code: "A10", name: "Antidiyabetikler", level: 2, parent: "A", drugCount: 186, children: ["A10A", "A10B"] },
  { code: "B01", name: "Antitrombotik Ajanlar", level: 2, parent: "B", drugCount: 94, children: ["B01A"] },
  { code: "C09", name: "RAA Sistemi Etkili Ajanlar", level: 2, parent: "C", drugCount: 148, children: ["C09A", "C09C"] },
  { code: "C10", name: "Lipid Modifiye Edici Ajanlar", level: 2, parent: "C", drugCount: 76, children: ["C10A"] },
  { code: "J01", name: "Antibakteriyeller (Sistemik)", level: 2, parent: "J", drugCount: 412, children: ["J01C", "J01D", "J01F"] },
  { code: "L04", name: "İmmünsüpresan Ajanlar", level: 2, parent: "L", drugCount: 128, children: ["L04A"] },
  { code: "M01", name: "Anti-inflamatuvar ve Antiromatizmal Ürünler", level: 2, parent: "M", drugCount: 142, children: ["M01A"] },
  { code: "N02", name: "Analjezikler", level: 2, parent: "N", drugCount: 198, children: ["N02B"] },

  // Level 3
  { code: "A10B", name: "Oral Antidiyabetikler", level: 3, parent: "A10", drugCount: 142, children: ["A10BA", "A10BB"] },
  { code: "B01A", name: "Antitrombotik Ajanlar", level: 3, parent: "B01", drugCount: 94, children: ["B01AA", "B01AB"] },
  { code: "C10A", name: "Kolesterol ve Trigliserid Düşürücüler", level: 3, parent: "C10", drugCount: 76, children: ["C10AA"] },
  { code: "J01C", name: "Beta-laktam Antibiyotikler, Penisilinler", level: 3, parent: "J01", drugCount: 98, children: ["J01CA", "J01CR"] },
  { code: "L04A", name: "İmmünsüpresan Ajanlar", level: 3, parent: "L04", drugCount: 128, children: ["L04AB", "L04AC"] },
  { code: "M01A", name: "Non-steroid Anti-inflamatuvar ve Antiromatizmal Ürünler", level: 3, parent: "M01", drugCount: 142, children: ["M01AE"] },
  { code: "N02B", name: "Diğer Analjezikler ve Antipiretikler", level: 3, parent: "N02", drugCount: 112, children: ["N02BE"] },

  // Level 4
  { code: "A10BA", name: "Biguanidler", level: 4, parent: "A10B", drugCount: 31, children: ["A10BA02"] },
  { code: "B01AA", name: "K Vitamini Antagonistleri", level: 4, parent: "B01A", drugCount: 8, children: ["B01AA03"] },
  { code: "C10AA", name: "HMG-CoA Redüktaz İnhibitörleri", level: 4, parent: "C10A", drugCount: 48, children: ["C10AA05"] },
  { code: "J01CA", name: "Geniş Spektrumlu Penisilinler", level: 4, parent: "J01C", drugCount: 34, children: ["J01CA04"] },
  { code: "J01CR", name: "Penisilin+Beta-laktamaz İnh. Kombinasyonları", level: 4, parent: "J01C", drugCount: 28, children: ["J01CR02"] },
  { code: "L04AB", name: "TNF-alfa İnhibitörleri", level: 4, parent: "L04A", drugCount: 22, children: ["L04AB04"] },
  { code: "M01AE", name: "Propiyonik Asit Türevleri", level: 4, parent: "M01A", drugCount: 45, children: ["M01AE01"] },
  { code: "N02BE", name: "Anilid Türevleri", level: 4, parent: "N02B", drugCount: 62, children: ["N02BE01"] },

  // Level 5 — Active substances
  { code: "A10BA02", name: "Metformin", level: 5, parent: "A10BA", drugCount: 31 },
  { code: "B01AA03", name: "Varfarin", level: 5, parent: "B01AA", drugCount: 6 },
  { code: "C10AA05", name: "Atorvastatin", level: 5, parent: "C10AA", drugCount: 19 },
  { code: "J01CA04", name: "Amoksisilin", level: 5, parent: "J01CA", drugCount: 28 },
  { code: "J01CR02", name: "Amoksisilin ve Enzim İnhibitörleri", level: 5, parent: "J01CR", drugCount: 18 },
  { code: "L04AB04", name: "Adalimumab", level: 5, parent: "L04AB", drugCount: 4 },
  { code: "M01AE01", name: "İbuprofen", level: 5, parent: "M01AE", drugCount: 45 },
  { code: "N02BE01", name: "Parasetamol", level: 5, parent: "N02BE", drugCount: 62 },
];

export const ATC_MAP = Object.fromEntries(ATC_TREE.map((n) => [n.code, n]));

export function searchATC(q: string): ATCNode[] {
  const query = q.toLowerCase().trim();
  if (!query) return ATC_TREE.filter((n) => n.level === 1);
  return ATC_TREE.filter(
    (n) =>
      n.code.toLowerCase().includes(query) ||
      n.name.toLowerCase().includes(query)
  );
}

export function getChildren(code: string): ATCNode[] {
  const node = ATC_MAP[code];
  if (!node?.children) return [];
  return node.children.map((c) => ATC_MAP[c]).filter(Boolean);
}
