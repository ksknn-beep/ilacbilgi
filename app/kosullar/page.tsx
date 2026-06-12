import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Kullanım Koşulları — İlaçBilgi",
};

const SECTIONS = [
  {
    title: "1. Genel Bilgilendirme ve Kabuller",
    content: `İlaçBilgi.com (bundan sonra "Platform" olarak anılacaktır), yalnızca bilgilendirme amacıyla tasarlanmış bir sağlık bilgi kaynağıdır. Platformu kullanarak aşağıdaki koşulları okuduğunuzu, anladığınızı ve kabul ettiğinizi beyan etmiş olursunuz.\n\nBu platform, ilaçlar hakkında genel bilgi sunmaktadır. Sunulan içerik tıbbi tavsiye niteliği taşımamaktadır ve profesyonel sağlık danışmanlığının yerini alamaz.`,
  },
  {
    title: "2. Tıbbi Sorumluluk Reddi",
    content: `Platform üzerindeki tüm içerikler yalnızca bilgilendirme amacı taşımaktadır. Herhangi bir ilaç kullanımına başlamadan, değiştirmeden veya sonlandırmadan önce mutlaka hekiminize veya eczacınıza danışınız.\n\nPlatform içeriğine dayanarak yapılan bireysel tıbbi kararların sorumluluğu tamamen kullanıcıya aittir. İlaçBilgi, bu kararlardan doğabilecek herhangi bir zarardan sorumlu tutulamaz.`,
  },
  {
    title: "3. Bilgi Doğruluğu ve Güncellik",
    content: `İlaçBilgi, sunulan bilgilerin doğruluğu ve güncelliği için makul düzeyde özen göstermektedir. Bununla birlikte ilaç bilgileri sık sık güncellenebildiğinden, platform içeriğinin her zaman en güncel bilgileri yansıttığı garanti edilemez.\n\nTüm prospektüs, doz ve etkileşim bilgileri için TİTCK (Türkiye İlaç ve Tıbbi Cihaz Kurumu) resmi kaynaklarını esas almanızı tavsiye ederiz.`,
  },
  {
    title: "4. Kullanıcı Hesabı",
    content: `Platforma kayıt yaptırmanız halinde, hesap güvenliğinden siz sorumlusunuz. Hesap bilgilerinizi üçüncü şahıslarla paylaşmayınız. Hesabınız üzerinden gerçekleştirilen tüm işlemlerden siz sorumlusunuz.\n\nPlatform, yanlış veya yanıltıcı bilgi sağlayan, başkasının kimliğine bürünen veya platformu kötüye kullanan kullanıcıların hesaplarını askıya alma veya silme hakkını saklı tutar.`,
  },
  {
    title: "5. Fikri Mülkiyet",
    content: `Platform üzerindeki tüm içerikler (metinler, görseller, veri tabanları, tasarım öğeleri) İlaçBilgi'nin fikri mülkiyetidir ve telif hakkı yasalarıyla korunmaktadır. Önceden yazılı izin alınmaksızın içeriklerin kopyalanması, dağıtılması veya ticari amaçla kullanılması yasaktır.`,
  },
  {
    title: "6. Değişiklikler",
    content: `İlaçBilgi, bu kullanım koşullarını önceden haber vermeksizin değiştirme hakkını saklı tutar. Değişiklikler yayımlandığı anda yürürlüğe girer. Platformu kullanmaya devam etmeniz, güncellenmiş koşulları kabul ettiğiniz anlamına gelir.`,
  },
  {
    title: "7. Uygulanacak Hukuk",
    content: `Bu koşullar Türkiye Cumhuriyeti hukukuna tabidir. Doğabilecek her türlü uyuşmazlıkta Ankara Mahkemeleri ve İcra Daireleri yetkilidir.`,
  },
];

export default function KosullarPage() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--surface)" }}>
      <Navbar />
      <main className="flex-1 pt-20">
        <div style={{ background: "linear-gradient(135deg, var(--navy-dark), var(--navy))" }} className="py-12">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <h1 className="text-3xl font-bold text-white mb-2">Kullanım Koşulları</h1>
            <p className="text-sm" style={{ color: "rgba(255,255,255,0.55)" }}>Son güncelleme: Haziran 2025</p>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
          <div
            className="rounded-2xl p-6 mb-8 flex items-start gap-4"
            style={{ background: "#FEF3E2", border: "1px solid #FAD7A0" }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D35400" strokeWidth="2" className="flex-shrink-0 mt-0.5">
              <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
            <p className="text-sm leading-relaxed" style={{ color: "#7D3C07" }}>
              Bu platform tıbbi tavsiye sunmamaktadır. İlaç kullanımına ilişkin tüm kararlarınız için bir sağlık profesyoneline danışınız.
            </p>
          </div>

          <div className="flex flex-col gap-8">
            {SECTIONS.map((s) => (
              <div key={s.title}>
                <h2 className="text-base font-bold mb-3" style={{ color: "var(--navy)" }}>{s.title}</h2>
                {s.content.split("\n\n").map((para, i) => (
                  <p key={i} className="text-sm leading-relaxed mb-3" style={{ color: "var(--text-secondary)" }}>{para}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
