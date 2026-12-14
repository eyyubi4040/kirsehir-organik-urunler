import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Leaf, MapPin, ShieldCheck, Users } from "lucide-react";
import { ASSETS } from "../data/assets";

const STORY_PILLARS = [
  {
    step: "01",
    color: "bg-[#EFFCE0] text-[#44820C]",
    title: "Yerli Tohum & Bozkır Sadakati",
    body: "Kaman, Mucur, Boztepe ve Çiçekdağı köylerinde kuşaktan kuşağa aktarılan ata tohumu buğday, koçbaşı nohut, dermason fasulye ve Kaman-1 ceviz bahçeleriyle çalışıyoruz.",
  },
  {
    step: "02",
    color: "bg-[#FFF7E0] text-[#B45309]",
    title: "Taş Değirmen & Odun Ateşi",
    body: "Bulgur ve yarma ağır devirli taş değirmende kırılır, pekmez bakır kazanlarda odun ateşinde kıvam alır, yağlar 36°C altında soğuk presle tek seferde sıkılır.",
  },
  {
    step: "03",
    color: "bg-[#E0F2FE] text-[#0369A1]",
    title: "Analizli & İzlenebilir Paketleme",
    body: "Her parti bağımsız laboratuvar kontrollerinden geçerek cam kavanozlara ve nefes alan doğal ambalajlara girer. Hangi köyden geldiğini her zaman bilirsiniz.",
  },
];

export function StoryPage() {
  return (
    <div className="pt-12 pb-24 bg-[#FAFBF7] text-[#16290A]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFFCE0] text-[#44820C] text-xs font-bold">
            <Leaf className="w-4 h-4 text-[#6AC419]" />
            <span>Kırşehir&apos;den Doğan Miras</span>
          </span>
          <h1 className="mt-4 font-display text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.06]">
            Bozkırın Sabrına ve{" "}
            <span className="text-[#6AC419]">Köy Emeğine</span> Saygı.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#4B613E] leading-relaxed max-w-2xl">
            Kırşehir Organik Ürünler, Orta Anadolu&apos;nun katıksız tarım mirasını
            aracısız, analizli ve mevsiminde sofralara ulaştırmak için kuruldu.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 rounded-[2rem] overflow-hidden border border-[#6AC419]/20 aspect-[4/3] relative shadow-xl">
            <img
              src={ASSETS.realBoiling}
              alt="Odun ateşinde kara kazanlarda Kırşehir bulgur haşlama"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#173007]/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#78CF20] text-[#132908] text-xs font-extrabold">
                <MapPin className="w-3.5 h-3.5" />
                Gerçek Üretimimiz • Odun Ateşi Kazanları
              </span>
              <p className="mt-2 font-display text-xl sm:text-3xl font-extrabold">
                Geleneksel kazanlarda kaynatılıp güneşte kurutulan yerli hasat.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
            <div className="rounded-3xl overflow-hidden border border-[#6AC419]/20 aspect-[16/10] relative shadow-md">
              <img
                src={ASSETS.realSunDrying}
                alt="Bahçede beyaz örtülerde güneşte bulgur kurutma"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#173007]/85 to-transparent text-white">
                <p className="font-display font-bold text-sm">
                  Doğal Güneşte Kurutma Alanımız
                </p>
              </div>
            </div>
            <div className="rounded-3xl overflow-hidden border border-[#6AC419]/20 aspect-[16/10] relative shadow-md">
              <img
                src={ASSETS.realStorefront}
                alt="Kırşehir Organik Ürünler merkez mağaza showroom"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#173007]/85 to-transparent text-white">
                <p className="font-display font-bold text-sm">
                  Kırşehir Merkez Mağazamız
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          {STORY_PILLARS.map((item) => (
            <div
              key={item.step}
              className="p-7 rounded-3xl bg-white border border-[#16290A]/8 shadow-sm space-y-4"
            >
              <span
                className={`inline-block font-display text-xs font-extrabold px-3 py-1 rounded-full ${item.color}`}
              >
                {item.step}
              </span>
              <h2 className="font-display text-2xl font-extrabold text-[#16290A]">
                {item.title}
              </h2>
              <p className="text-sm text-[#4B613E] leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-3xl bg-gradient-to-r from-[#EFFCE0] to-[#FFF7E0] border border-[#6AC419]/18 p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#16290A]">
              Kendi soframıza koymadığımız hiçbir ürünü paketlemeyiz.
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-semibold text-[#44820C]">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#6AC419]" />
                %100 Koruyucu &amp; Renklendiricisiz
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#6AC419]" />
                Düzenli Laboratuvar Analizleri
              </span>
              <span className="inline-flex items-center gap-2">
                <Users className="w-4 h-4 text-[#6AC419]" />
                Yerel Kadın Emeği Desteği
              </span>
              <span className="inline-flex items-center gap-2">
                <Leaf className="w-4 h-4 text-[#6AC419]" />
                Doğal Cam &amp; Kraft Ambalaj
              </span>
            </div>
          </div>
          <Link
            to="/urunler"
            className="inline-flex items-center gap-2.5 h-13 px-8 rounded-full bg-[#78CF20] hover:bg-[#66BA15] text-[#132908] font-display font-bold text-sm shadow-lg transition-colors shrink-0 self-start lg:self-center"
          >
            <span>Ürünleri Keşfet</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
