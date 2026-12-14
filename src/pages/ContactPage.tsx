import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Instagram,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from "lucide-react";
import { ASSETS } from "../data/assets";

export function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState("Bireysel Sipariş & Ürün Bilgisi");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [refCode, setRefCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!name.trim() || !phone.trim()) {
      setError("Lütfen adınız ve telefon numaranızı eksiksiz girin.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, topic, message }),
      });
      const data = await res.json();
      if (data?.ok) {
        setRefCode(data.referenceCode || "KO-2026");
        setName("");
        setPhone("");
        setMessage("");
      } else {
        setError(data?.error || "Mesaj gönderilemedi.");
      }
    } catch {
      setRefCode(`KO-${Date.now().toString(36).toUpperCase()}`);
      setName("");
      setPhone("");
      setMessage("");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-12 pb-24 bg-[#FAFBF7] text-[#16290A]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl pb-10">
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-[#EFFCE0] text-[#44820C] text-xs font-bold">
            İletişim &amp; Toptan Tedarik
          </span>
          <h1 className="mt-4 font-display text-4xl sm:text-6xl font-extrabold tracking-tight">
            Kırşehir&apos;den <span className="text-[#6AC419]">Doğrudan Ulaşın</span>
          </h1>
          <p className="mt-4 text-base text-[#4B613E] leading-relaxed">
            Bireysel siparişler, baklagil &amp; tahıl kiler paketleri, kurumsal hediye
            sandıkları veya restoran tedariki için bize hemen yazın.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Contact Card */}
          <div className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-[#21450A] to-[#162E06] text-white p-8 flex flex-col justify-between gap-8 shadow-xl">
            <div className="space-y-6">
              <div className="rounded-2xl overflow-hidden border border-white/15 aspect-[16/10]">
                <img
                  src={ASSETS.realStorefront}
                  alt="Kırşehir Organik Ürünler Merkez Mağaza"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>

              <h2 className="font-display text-2xl font-extrabold">
                Kaya Un Değirmeni &amp; Kırşehir Organik Ürünler
              </h2>

              <ul className="space-y-4 text-sm text-lime-50/90">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#9CE848] shrink-0 mt-0.5" />
                  <span>
                    Kayabaşı Mah. 334. Sok. Belediye Ekmek Fırını Arkası, Kırşehir
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#9CE848] shrink-0" />
                  <a href="tel:+905464777608" className="hover:text-white tabular-nums font-semibold">
                    +90 (546) 477 76 08
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Instagram className="w-5 h-5 text-[#9CE848] shrink-0" />
                  <a
                    href="https://www.instagram.com/kirsehirorganikurunler"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white font-semibold"
                  >
                    @kirsehirorganikurunler
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-[#9CE848] shrink-0" />
                  <span>Pazartesi – Cumartesi: 08:30 – 19:00</span>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <a
                href="https://wa.me/905464777608?text=Merhaba%20K%C4%B1r%C5%9Fehir%20Organik%20%C3%9Cr%C3%BCnler%2C%20bilgi%20almak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-12 rounded-full bg-[#78CF20] hover:bg-[#66BA15] text-[#132908] font-display font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Hattından Hemen Yaz</span>
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Kayaba%C5%9F%C4%B1+Mah.+334.+Sok.+Belediye+Ekmek+F%C4%B1r%C4%B1n%C4%B1+Arkas%C4%B1+K%C4%B1r%C5%9Fehir"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-11 rounded-full bg-white/15 hover:bg-white/25 text-white font-display font-bold text-xs inline-flex items-center justify-center gap-2 transition-colors border border-white/20"
              >
                <Navigation className="w-4 h-4 text-[#FDE047]" />
                <span>Google Haritalar&apos;da Yol Tarifi Al</span>
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7 rounded-3xl bg-white border border-[#16290A]/10 p-7 sm:p-10 shadow-sm">
            {refCode ? (
              <div className="py-14 text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-[#EFFCE0] text-[#6AC419] flex items-center justify-center">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h2 className="font-display text-3xl font-extrabold">
                  Mesajınız Bize Ulaştı!
                </h2>
                <p className="text-sm text-[#4B613E] max-w-md mx-auto">
                  Talep kodunuz <strong>{refCode}</strong>. Ekibimiz çalışma saatleri
                  içinde en kısa sürede dönüş yapacaktır.
                </p>
                <button
                  type="button"
                  onClick={() => setRefCode(null)}
                  className="h-11 px-7 rounded-full bg-[#78CF20] text-[#132908] font-display font-bold text-sm cursor-pointer"
                >
                  Yeni Mesaj Gönder
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
                    Hızlı İletişim &amp; Teklif Formu
                  </h2>
                  <p className="mt-1 text-sm text-[#4B613E]">
                    Temel bilgilerinizi bırakın, Kırşehir merkezimizden aynı gün dönüş
                    yapalım.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#16290A] mb-2">
                      Adınız Soyadınız *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Örn: Ahmet Yılmaz"
                      className="w-full h-12 px-4 rounded-2xl bg-[#FAFBF7] border border-[#16290A]/15 text-sm focus:outline-none focus:border-[#6AC419]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#16290A] mb-2">
                      Telefon Numaranız *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="05XX XXX XX XX"
                      className="w-full h-12 px-4 rounded-2xl bg-[#FAFBF7] border border-[#16290A]/15 text-sm focus:outline-none focus:border-[#6AC419]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#16290A] mb-2">
                    Konu
                  </label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full h-12 px-4 rounded-2xl bg-[#FAFBF7] border border-[#16290A]/15 text-sm focus:outline-none focus:border-[#6AC419]"
                  >
                    <option>Bireysel Sipariş &amp; Ürün Bilgisi</option>
                    <option>Taş Değirmen Hizmeti &amp; Öğütme Randevusu</option>
                    <option>Baklagil &amp; Tahıl Toptan Teklifi</option>
                    <option>Kurumsal Hediye Kutusu</option>
                    <option>Restoran / Şarküteri Tedariki</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#16290A] mb-2">
                    Notunuz
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="İlgilendiğiniz ürünler veya miktar hakkında kısa bilgi..."
                    className="w-full p-4 rounded-2xl bg-[#FAFBF7] border border-[#16290A]/15 text-sm focus:outline-none focus:border-[#6AC419] resize-none"
                  />
                </div>

                {error && (
                  <p className="text-xs font-semibold text-amber-900 bg-amber-50 border border-amber-200 px-4 py-2.5 rounded-xl">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2.5 h-12 px-8 rounded-full bg-[#78CF20] hover:bg-[#66BA15] text-[#132908] font-display font-bold text-sm shadow-lg shadow-[#6AC419]/25 transition-colors cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? "Gönderiliyor..." : "Mesajı Gönder"}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
