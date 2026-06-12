import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Gizlilik Politikası — İlaçBilgi",
};

const SECTIONS = [
  {
    title: "1. Toplanan Veriler",
    content: `Platformumuza üye olduğunuzda veya platformu kullandığınızda aşağıdaki verileri toplayabiliriz:\n\n• **Hesap bilgileri:** Ad, soyad, e-posta adresi, meslek, kurum bilgisi\n• **Kullanım verileri:** Arama sorguları, görüntülenen sayfalar, oturum süresi, IP adresi\n• **Cihaz bilgileri:** Tarayıcı türü, işletim sistemi, ekran çözünürlüğü\n• **Çerezler:** Oturum yönetimi ve tercih kayıt amaçlı`,
  },
  {
    title: "2. Verilerin Kullanım Amaçları",
    content: `Toplanan veriler aşağıdaki amaçlarla kullanılmaktadır:\n\n• Platform hizmetlerinin sunulması ve iyileştirilmesi\n• Kişiselleştirilmiş içerik ve arama sonuçları\n• Güvenlik ve dolandırıcılık önleme\n• Yasal yükümlülüklerin yerine getirilmesi\n• Anonim istatistiksel analizler`,
  },
  {
    title: "3. Veri Paylaşımı",
    content: `Kişisel verileriniz aşağıdaki durumlar dışında üçüncü taraflarla paylaşılmaz:\n\n• Açık rızanızın bulunması halinde\n• Yasal zorunluluk (mahkeme kararı, resmi kurum talebi)\n• Platform hizmet sağlayıcıları (barındırma, analitik) — bu sağlayıcılar KVKK kapsamında veri işleme sözleşmesiyle bağlıdır\n\nKişisel veriler ticari amaçla satılmaz veya kiralanmaz.`,
  },
  {
    title: "4. Veri Güvenliği",
    content: `Verilerinizin güvenliği için SSL/TLS şifreleme, güvenli veri depolama, erişim kontrolü ve düzenli güvenlik denetimleri gibi teknik ve idari tedbirler uygulanmaktadır. Bununla birlikte, internet üzerinden veri aktarımının %100 güvenli olduğu garanti edilemez.`,
  },
  {
    title: "5. KVKK Kapsamındaki Haklarınız",
    content: `6698 sayılı Kişisel Verilerin Korunması Kanunu uyarınca aşağıdaki haklara sahipsiniz:\n\n• Kişisel verilerinizin işlenip işlenmediğini öğrenme\n• İşlenmiş ise bilgi talep etme\n• İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme\n• Yurt içi / yurt dışı aktarım bilgisi alma\n• Eksik veya yanlış verilerin düzeltilmesini talep etme\n• Yasal koşulların oluşması halinde silinmesini talep etme\n• Haklarınızın ihlali halinde yetkili kuruma şikayet etme`,
  },
  {
    title: "6. Çerezler (Cookies)",
    content: `Platform, işlevsellik ve deneyimi iyileştirmek amacıyla çerezler kullanmaktadır. Tarayıcı ayarlarınızdan çerezleri devre dışı bırakabilirsiniz; ancak bu durumda bazı platform özelliklerinin düzgün çalışmayabileceğini lütfen göz önünde bulundurunuz.`,
  },
  {
    title: "7. İletişim",
    content: `Gizlilik politikamıza ilişkin sorularınız veya KVKK kapsamındaki başvurularınız için:\n\nE-posta: kvkk@ilacbilgi.com\nAdres: Ankara, Türkiye\n\nBaşvurularınıza 30 gün içinde yanıt verilecektir.`,
  },
];

export default function GizlilikPage() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--surface)" }}>
      <Navbar />
      <main className="flex-1 pt-20">
        <div style={{ background: "linear-gradient(135deg, var(--navy-dark), var(--navy))" }} className="py-12">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <h1 className="text-3xl font-bold text-white mb-2">Gizlilik Politikası</h1>
            <p className="text-sm" style={{ color: "rgba(255,255,255,0.55)" }}>Son güncelleme: Haziran 2025 · KVKK uyumlu</p>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
          <div className="flex flex-col gap-8">
            {SECTIONS.map((s) => (
              <div key={s.title}>
                <h2 className="text-base font-bold mb-3" style={{ color: "var(--navy)" }}>{s.title}</h2>
                {s.content.split("\n\n").map((para, i) => (
                  <div key={i} className="mb-3">
                    {para.split("\n").map((line, j) => (
                      <p key={j} className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                        {line}
                      </p>
                    ))}
                  </div>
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
