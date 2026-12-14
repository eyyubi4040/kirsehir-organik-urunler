import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Cog,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Wheat,
} from "lucide-react";
import { ASSETS } from "../data/assets";

const MILL_SERVICES = [
  {
    code: "01",
    badge: "En Çok Tercih Edilen",
    badgeStyle: "bg-[#EFFCE0] text-[#44820C]",
    title: "Tam Buğday & Köy Unu Öğütme",
    description:
      "Kendi yetiştirdiğiniz veya temin ettiğiniz yerli buğday, siyez, karakılçık, arpa ve çavdarı yavaş devirli taş değirmenimizde yakmadan, rüşeymini ve doğal kokusunu koruyarak un haline getiriyoruz.",
    details: ["Yavaş devir soğuk öğütme", "Kepekli veya elenmiş seçenek", "Besin değeri kayıpsız"],
  },
  {
    code: "02",
    badge: "Geleneksel Kırım",
    badgeStyle: "bg-[#FFF7E0] text-[#B45309]",
    title: "Bulgur & Yarma Kırımı",
    description:
      "Haşlayıp güneşte kuruttuğunuz köy buğdaylarınızı isteğinize göre iri pilavlık bulgur, ince köftelik bulgur veya keşkeklik/çorbalık yarma boyutlarında tek tip ve taşsız olarak kırıp eliyoruz.",
    details: ["Pilavlık & köftelik ince kırım", "Keşkeklik ve çorbalık yarma", "Eleme ve kepek ayırma"],
  },
  {
    code: "03",
    badge: "Ev Kileri",
    badgeStyle: "bg-[#FFEDD5] text-[#C2410C]",
    title: "Ev Tarhanası, Mısır & Bakliyat Çekimi",
    description:
      "Güneşte kuruttuğunuz ev yapımı tarhanalarınızı topaklanmadan incecik çekiyor; mısır unu, nohut unu ve mercimek unu gibi özel kiler öğütmelerini hijyenik ortamda hazırlıyoruz.",
    details: ["Topaksız homojen tarhana", "Mısır & nohut unu çekimi", "Ürüne özel temiz hazne"],
  },
  {
    code: "04",
    badge: "Aromatik",
    badgeStyle: "bg-[#E0F2FE] text-[#0369A1]",
    title: "Baharat, Çörek Otu & Kuru Ürün Öğütme",
    description:
      "Kurutulmuş kırmızı biber, sumak, kekik, kimyon, çörek otu ve keten tohumu gibi ürünleri yağını yakmadan taze çekerek aroması en yüksek haliyle teslim ediyoruz.",
    details: ["Isıtmadan taze çekim", "Yüksek aroma koruması", "Aynı gün teslim"],
  },
];

const WORKFLOW = [
  {
    step: "01",
    title: "Mahsul Kabul & Eleme",
    text: "Getirdiğiniz buğday, tarhana veya kuru mahsul tartılır; gerekiyorsa yabancı maddelerden ve tozdan ayrıştırılır.",
  },
  {
    step: "02",
    title: "Gözünüzün Önünde Öğütme",
    text: "Kendi mahsulünüz başka hiçbir ürünle karıştırılmadan, tamamen şeffaf ve hijyenik biçimde taş değirmende öğütülür.",
  },
  {
    step: "03",
    title: "Eleme & Taze Teslim",
    text: "İstediğiniz incelikte elenmiş taze un, bulgur veya tarhananız temiz çuvallarınıza / paketlerinize doldurularak teslim edilir.",
  },
];

export function MillPage() {
  const waUrl = `https://wa.me/905464777608?text=${encodeURIComponent(
    "Merhaba Kırşehir Organik Ürünler (Kaya Un Değirmeni), taş değirmen hizmetiniz hakkında bilgi almak istiyorum."
  )}`;

  return (
    <div className="pt-12 pb-24 bg-[#FAFBF7] text-[#16290A]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Hero Band */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-16">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFFCE0] text-[#44820C] text-xs font-bold">
              <Cog className="w-4 h-4 text-[#6AC419]" />
              <span>Kaya Un Değirmeni • 1960&apos;tan Günümüze</span>
            </span>

            <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.06]">
              Mahsulünüzü Getirin,{" "}
              <span className="text-[#5CB012]">Taş Değirmende</span> Taze
              Öğütelim.
            </h1>

            <p className="text-base sm:text-lg text-[#4B613E] leading-relaxed">
              Kendi buğdayınızdan mis kokulu tam buğday unu, haşlanmış buğdayınızdan
              pilavlık-köftelik bulgur ve yarma, kuruttuğunuz ev tarhananızdan incecik
              köy tarhanası — hepsi gözünüzün önünde, yakmadan ve karıştırmadan.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 h-13 px-7 rounded-full bg-[#78CF20] hover:bg-[#66BA15] text-[#132908] font-display font-bold text-sm sm:text-base shadow-lg shadow-[#6AC419]/30 transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp&apos;tan Randevu &amp; Bilgi Al</span>
              </a>
              <a
                href="tel:+905464777608"
                className="inline-flex items-center gap-2 h-13 px-6 rounded-full bg-[#FFF7E0] hover:bg-[#FEF0C3] text-[#9A5B04] font-display font-bold text-sm sm:text-base transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#D97706]" />
                <span>+90 (546) 477 76 08</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-[2rem] overflow-hidden border-2 border-[#6AC419]/25 aspect-[4/3] shadow-2xl bg-[#F4FBE9]">
              <img
                src={ASSETS.millService}
                alt="Kırşehir Organik Ürünler geleneksel taş değirmende taze buğday ve bulgur öğütme hizmeti"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#16290A]/75 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-3 text-white">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#78CF20] text-[#132908] text-xs font-extrabold">
                    <Wheat className="w-3.5 h-3.5" />
                    Yavaş Devir • Soğuk Öğütme
                  </span>
                  <p className="mt-1.5 font-display font-bold text-lg">
                    Buğdayın rüşeymini ve aromasını yakmadan öğütüm
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Mill Service Cards */}
        <section className="py-14 border-t border-[#16290A]/10">
          <div className="max-w-2xl mb-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF7E0] text-[#B45309] text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Hizmet Kapsamımız</span>
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-[#16290A]">
              Değirmenimizde Neler Öğütüyoruz?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MILL_SERVICES.map((srv) => (
              <div
                key={srv.code}
                className="rounded-3xl bg-white p-7 sm:p-8 border border-[#16290A]/8 shadow-sm hover:shadow-xl hover:border-[#6AC419]/40 transition-all flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${srv.badgeStyle}`}
                    >
                      {srv.badge}
                    </span>
                    <span className="font-display text-sm font-extrabold text-[#6AC419] tabular-nums">
                      {srv.code}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-extrabold text-[#16290A]">
                    {srv.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#4B613E] leading-relaxed">
                    {srv.description}
                  </p>
                </div>

                <ul className="pt-4 border-t border-[#16290A]/8 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {srv.details.map((d) => (
                    <li
                      key={d}
                      className="flex items-center gap-1.5 text-xs font-semibold text-[#44820C]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#6AC419] shrink-0" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 3-Step Transparent Process */}
        <section className="mt-8 rounded-[2rem] bg-gradient-to-br from-[#1F4009] via-[#2C590E] to-[#183307] text-white p-8 sm:p-12 shadow-xl">
          <div className="max-w-2xl mb-10">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white/15 text-[#D5F8A8] text-xs font-bold">
              Şeffaf &amp; Hijyenik Süreç
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold">
              Kendi Mahsulünüz Başka Ürünle Karışmaz
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WORKFLOW.map((item) => (
              <div
                key={item.step}
                className="p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 space-y-3"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#78CF20] text-[#132908] font-display font-extrabold text-sm">
                  {item.step}
                </span>
                <h3 className="font-display text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-lime-50/85 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 pt-8 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-lime-50/90">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#9CE848]" />
                Pazartesi – Cumartesi 08:30 – 19:00
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#9CE848]" />
                Kayabaşı Mah. 334. Sok. Belediye Ekmek Fırını Arkası, Kırşehir
              </span>
            </div>

            <Link
              to="/iletisim"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#FBBF24] hover:bg-[#F59E0B] text-[#16290A] font-display font-bold text-sm transition-colors self-start sm:self-auto"
            >
              <span>Adres &amp; Yol Tarifi</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
