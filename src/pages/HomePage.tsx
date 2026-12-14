import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronDown,
  Cog,
  FlaskConical,
  Leaf,
  MapPin,
  MessageCircle,
  Quote,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Sprout,
  Star,
  Wheat,
} from "lucide-react";
import { EditorialHero } from "../components/EditorialHero";
import { ProductCard } from "../components/ProductCard";
import { RealGallerySection } from "../components/RealGallerySection";
import { ASSETS } from "../data/assets";
import {
  CATEGORIES,
  FAQS,
  HARVEST_CALENDAR,
  TESTIMONIALS,
  type Product,
  type ProductCategory,
} from "../data/products";
import { useProducts } from "../context/ProductsContext";

interface HomePageProps {
  onInspectProduct: (product: Product) => void;
}

const HIGHLIGHTS = [
  {
    icon: Leaf,
    title: "%100 Doğal & Katkısız",
    sub: "Zirai ilaçsız, parlatmasız, analizli",
    bg: "bg-[#EFFCE0] text-[#44820C]",
  },
  {
    icon: Wheat,
    title: "Yerli Baklagil & Tahıl",
    sub: "Bulgur, yarma, fasulye, nohut, mercimek",
    bg: "bg-[#FFF7E0] text-[#B45309]",
  },
  {
    icon: Sparkles,
    title: "Kırşehir Merkez Mağaza",
    sub: "Yerinde taze tadım & dilediğiniz gramajda tartım",
    bg: "bg-[#E0F2FE] text-[#0369A1]",
  },
  {
    icon: Cog,
    title: "Taş Değirmen Hizmeti",
    sub: "Buğday, bulgur, yarma & tarhana taze öğütme",
    bg: "bg-[#FFEDD5] text-[#C2410C]",
  },
];

const SEASON_THEMES = [
  "bg-[#78CF20] text-[#132908]",
  "bg-[#F59E0B] text-[#16290A]",
  "bg-[#E05A2B] text-white",
  "bg-[#0284C7] text-white",
];

export function HomePage({ onInspectProduct }: HomePageProps) {
  const { products } = useProducts();
  const [activeCategory, setActiveCategory] = useState<ProductCategory>("Tümü");
  const [activeSeasonIdx, setActiveSeasonIdx] = useState(1);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const filteredProducts =
    activeCategory === "Tümü"
      ? products
      : products.filter((p) => p.category === activeCategory);

  const legumesProducts = products.filter((p) => p.category === "Baklagil & Tahıl");
  const activeSeason = HARVEST_CALENDAR[activeSeasonIdx];

  return (
    <div className="bg-[#FAFBF7] text-[#16290A]">
      {/* 1. Bright Sunlit Full-Bleed Hero */}
      <EditorialHero onSelectCategory={setActiveCategory} />

      {/* 2. Vibrant 4-Color Trust & Benefit Strip */}
      <section className="py-10 bg-white border-b border-[#16290A]/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-[#FAFBF7] border border-[#16290A]/6"
                >
                  <span
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${item.bg}`}
                  >
                    <Icon className="w-6 h-6" />
                  </span>
                  <div>
                    <p className="font-display font-bold text-sm text-[#16290A]">
                      {item.title}
                    </p>
                    <p className="text-xs text-[#4B613E] mt-0.5">{item.sub}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Dedicated Sunlit Kuru Baklagil & Tahıl Showcase */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-[#FFF9EB] via-[#FAFBF7] to-[#F2FDE4] border-b border-[#6AC419]/12">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FEF3C7] text-[#B45309] text-xs font-bold">
                <Wheat className="w-4 h-4" />
                <span>Kırşehir Kuru Tarım &amp; Taş Değirmen</span>
              </span>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-[#16290A] tracking-tight">
                Doğal Kuru Baklagiller &amp; Tahıllar
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#4B613E] leading-relaxed">
                Parlatma ve yağlama yapılmamış yerli dermason fasulye, koçbaşı nohut,
                kırmızı-yeşil köy mercimeği, taş değirmen bulguru, köy düğüsü ve dövme
                yarma.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setActiveCategory("Baklagil & Tahıl");
                document
                  .getElementById("katalog-bolumu")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-[#FBBF24] hover:bg-[#F59E0B] text-[#16290A] text-xs sm:text-sm font-bold shadow-sm transition-colors self-start md:self-auto cursor-pointer"
            >
              <span>Baklagilleri Filtrele ({legumesProducts.length})</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
            {legumesProducts.map((item) => (
              <motion.button
                key={item.id}
                type="button"
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
                onClick={() => onInspectProduct(item)}
                className="group text-left rounded-3xl bg-white p-3 border border-[#16290A]/8 shadow-sm hover:shadow-xl hover:border-[#F59E0B]/50 transition-all cursor-pointer flex flex-col"
              >
                <div className="aspect-[4/4.6] w-full rounded-2xl overflow-hidden bg-[#FFF9EB]">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="pt-3 px-1 flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-bold text-[#D97706] truncate">
                      {item.origin}
                    </p>
                    <h3 className="mt-0.5 font-display text-sm sm:text-base font-bold text-[#16290A] group-hover:text-[#6AC419] transition-colors leading-snug">
                      {item.name}
                    </h3>
                  </div>
                  <p className="font-display text-base font-extrabold text-[#44820C] tabular-nums">
                    {item.variants[0].price} ₺
                    <span className="text-[11px] font-medium text-[#4B613E] ml-1">
                      / {item.variants[0].label.split(" ").slice(0, 2).join(" ")}
                    </span>
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Full Interactive Product Catalog */}
      <section id="katalog-bolumu" className="py-18 sm:py-24 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFFCE0] text-[#44820C] text-xs font-bold">
                <Sprout className="w-4 h-4 text-[#6AC419]" />
                <span>2026 Yeni Mahsul Kileri</span>
              </span>
              <h2 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold text-[#16290A] tracking-tight">
                Tüm Kırşehir Organik Ürünleri
              </h2>
            </div>

            <Link
              to="/urunler"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#44820C] hover:text-[#6AC419] transition-colors shrink-0 group"
            >
              <span>Detaylı Arama &amp; Tüm Katalog ({products.length})</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Colorful Interactive Category Filter Pills */}
          <div className="flex items-center gap-2.5 overflow-x-auto pb-4 mb-10 no-scrollbar">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              const count =
                cat === "Tümü"
                  ? products.length
                  : products.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`relative px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? "text-[#132908] shadow-md shadow-[#6AC419]/25"
                      : "bg-white text-[#3B522E] border border-[#16290A]/10 hover:border-[#6AC419] hover:text-[#44820C]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="vibrant-cat-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[#78CF20] -z-10"
                    />
                  )}
                  <span>{cat}</span>
                  <span className="ml-1.5 text-xs opacity-80 tabular-nums">
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onInspect={onInspectProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4.5 Real Storefront & Wood-Fire Production Photo Gallery (All 20 Real Photos) */}
      <RealGallerySection />

      {/* 4.7 Dedicated Stone Mill Service Showcase ("Taş Değirmen Hizmetimiz") */}
      <section className="py-18 sm:py-24 bg-gradient-to-br from-[#F4FDE8] via-[#FAFBF7] to-[#FFF9EB]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFFCE0] text-[#44820C] text-xs font-bold border border-[#6AC419]/25">
                <Cog className="w-4 h-4 text-[#6AC419]" />
                <span>Kaya Un Değirmeni • 1960&apos;tan Günümüze</span>
              </span>

              <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#16290A] tracking-tight leading-[1.08]">
                Aynı Zamanda{" "}
                <span className="text-[#5CB012]">Taş Değirmen</span> Hizmeti
                Veriyoruz.
              </h2>

              <p className="text-sm sm:text-base text-[#4B613E] leading-relaxed">
                Kendi buğdayınızı, haşladığınız köy bulgurunuzu, ev tarhananızı, mısır
                veya baharatınızı Kırşehir merkez değirmenimize getirin; gözünüzün
                önünde, hiçbir ürünle karıştırmadan yavaş devirli taş değirmende
                yakmadan taze öğütelim.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {[
                  "Tam Buğday & Köy Unu Öğütme",
                  "Pilavlık & Köftelik Bulgur Kırımı",
                  "Keşkeklik & Çorbalık Yarma",
                  "Ev Tarhanası & Baharat Çekimi",
                ].map((srv) => (
                  <div
                    key={srv}
                    className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-white border border-[#16290A]/8 shadow-xs text-xs sm:text-sm font-bold text-[#16290A]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#6AC419] shrink-0" />
                    <span>{srv}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/degirmen"
                  className="inline-flex items-center gap-2.5 h-12 px-7 rounded-full bg-[#78CF20] hover:bg-[#66BA15] text-[#132908] font-display font-bold text-sm shadow-lg shadow-[#6AC419]/25 transition-colors"
                >
                  <span>Değirmen Hizmetini İncele</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={`https://wa.me/905464777608?text=${encodeURIComponent(
                    "Merhaba Kırşehir Organik Ürünler, taş değirmen öğütme hizmetiniz hakkında bilgi almak istiyorum."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-[#FFF7E0] hover:bg-[#FEF0C3] text-[#9A5B04] font-display font-bold text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#D97706]" />
                  <span>Randevu &amp; Fiyat Sor</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-[2rem] overflow-hidden border-2 border-[#6AC419]/25 aspect-[4/3] shadow-2xl bg-white">
                <img
                  src={ASSETS.millService}
                  alt="Kırşehir Organik Ürünler taş değirmen hizmeti: taze buğday unu ve bulgur öğütme"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#16290A]/75 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#FBBF24] text-[#16290A] text-xs font-extrabold">
                    Gözünüzün Önünde • Hijyenik &amp; Karışımsız
                  </span>
                  <p className="mt-1.5 font-display font-bold text-lg sm:text-xl">
                    Rüşeymini kaybetmeyen yavaş devirli soğuk öğütüm
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Rich Lively Emerald Terroir Band (Replacing gloomy black!) */}
      <section className="py-20 sm:py-24 bg-gradient-to-br from-[#1F4009] via-[#2C590E] to-[#183307] text-white relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-28 w-[460px] h-[460px] rounded-full bg-[#FBBF24]/18 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#9CE848]/18 blur-[110px]"
        />

        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="relative rounded-[2rem] overflow-hidden border-2 border-white/20 aspect-[4/3] shadow-2xl">
                <img
                  src={ASSETS.kirsehirTerroir}
                  alt="Kırşehir Kaman ceviz bahçeleri ve güneşli bozkır yaylaları"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover css-parallax-img"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#173007]/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FBBF24] text-[#16290A] text-xs font-bold">
                    <MapPin className="w-3.5 h-3.5" />
                    Hirfanlı &amp; Çiçekdağı Havzası
                  </span>
                  <p className="mt-2 font-display text-xl sm:text-2xl font-bold text-white">
                    Güneşli bozkırın doğal minerali, her kaşıkta gerçek lezzet.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 text-[#FEF08A] text-xs font-bold">
                <Sparkles className="w-4 h-4" />
                <span>Neden Kırşehir Organik Ürünler?</span>
              </span>

              <h2 className="font-display text-3xl sm:text-5xl font-extrabold leading-[1.1] tracking-tight">
                Tarladan Sofraya{" "}
                <span className="text-[#B7F370]">Tam Güven</span> &amp; Tazelik.
              </h2>

              <p className="text-sm sm:text-base text-lime-50/90 leading-relaxed">
                Kırşehir&apos;in yüksek rakımlı kuru havası, yerli tohum baklagillerde
                yüksek protein, Kaman cevizinde dolgun iç ve yayla balında eşsiz kekik
                aroması oluşturur.
              </p>

              <div className="space-y-3.5 pt-2">
                <div className="flex gap-4 p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15">
                  <span className="w-11 h-11 rounded-xl bg-[#9CE848]/25 text-[#B7F370] flex items-center justify-center shrink-0">
                    <FlaskConical className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-white">
                      Her Partide Laboratuvar Analizi
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-lime-50/80">
                      Prolin, aflatoksin ve zirai kalıntı testlerinden geçen ürünler
                      güvenle paketlenir.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15">
                  <span className="w-11 h-11 rounded-xl bg-[#FBBF24]/25 text-[#FDE047] flex items-center justify-center shrink-0">
                    <Snowflake className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-white">
                      Hijyenik Mağaza &amp; Soğuk Dolap Saklama
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-lime-50/80">
                      Yayık tereyağı, çömlek peyniri ve süt ürünlerimiz mağazamızda
                      soğuk zincir dolaplarında her gün taze sunulur.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15">
                  <span className="w-11 h-11 rounded-xl bg-[#FB923C]/25 text-[#FDBA74] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-white">
                      Parlatmasız Baklagil &amp; Taş Değirmen
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-lime-50/80">
                      Bulgur, yarma, fasulye, nohut ve mercimek kimyasal parlatma
                      görmeden elenir.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/hikayemiz"
                  className="inline-flex items-center gap-2.5 h-12 px-7 rounded-full bg-[#FBBF24] hover:bg-[#F59E0B] text-[#16290A] font-display font-bold text-sm shadow-lg transition-colors"
                >
                  <span>Üretim Hikayemizi Oku</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Lively Colorful 4-Season Harvest Calendar */}
      <section className="py-18 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFFCE0] text-[#44820C] text-xs font-bold">
                <Leaf className="w-4 h-4 text-[#6AC419]" />
                <span>Dört Mevsim Kırşehir</span>
              </span>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-[#16290A]">
                Mevsiminde Hasat Takvimi
              </h2>
            </div>

            <div className="inline-flex flex-wrap gap-2 p-1.5 rounded-full bg-[#F4FBE9] border border-[#6AC419]/15 self-start">
              {HARVEST_CALENDAR.map((item, idx) => {
                const active = idx === activeSeasonIdx;
                return (
                  <button
                    key={item.season}
                    type="button"
                    onClick={() => setActiveSeasonIdx(idx)}
                    className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      active
                        ? `${SEASON_THEMES[idx]} shadow-sm`
                        : "text-[#4B613E] hover:text-[#16290A]"
                    }`}
                  >
                    {item.season}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeSeason.season}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.24 }}
              className="rounded-3xl bg-gradient-to-br from-[#F5FDEA] to-[#FFFDF5] border border-[#6AC419]/18 p-7 sm:p-10 shadow-sm"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5">
                  <span
                    className={`inline-block px-3.5 py-1 rounded-full text-xs font-bold ${SEASON_THEMES[activeSeasonIdx]}`}
                  >
                    {activeSeason.season} • {activeSeason.months}
                  </span>
                  <h3 className="mt-4 font-display text-2xl sm:text-3xl font-extrabold text-[#16290A] leading-snug">
                    {activeSeason.headline}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#4B613E] leading-relaxed">
                    {activeSeason.summary}
                  </p>
                  <Link
                    to="/hasat-takvimi"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#44820C] hover:text-[#6AC419]"
                  >
                    <span>Yıllık Takvimin Tamamını Gör</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {activeSeason.items.map((prod) => (
                    <div
                      key={prod.name}
                      className="p-5 rounded-2xl bg-white border border-[#16290A]/8 shadow-sm flex flex-col justify-between gap-4"
                    >
                      <div>
                        <span className="inline-block px-2.5 py-1 rounded-full bg-[#EFFCE0] text-[#44820C] text-[11px] font-bold">
                          {prod.status}
                        </span>
                        <h4 className="mt-3 font-display text-lg font-bold text-[#16290A]">
                          {prod.name}
                        </h4>
                      </div>
                      <p className="text-xs font-medium text-[#4B613E] flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#6AC419]" />
                        {prod.location}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 7. Cheerful Customer Voices */}
      <section className="py-18 sm:py-24 bg-[#F4FDE8] border-y border-[#6AC419]/12">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-[#FFF7E0] text-[#D97706] mb-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
              <span className="ml-2 text-xs font-bold text-[#92400E]">
                4.9 / 5 • 1.400+ Mutlu Sofradan
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#16290A]">
              Müşterilerimiz Ne Diyor?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <motion.div
                key={t.name}
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
                className="p-7 rounded-3xl bg-white border border-[#6AC419]/15 shadow-sm flex flex-col justify-between gap-6"
              >
                <div>
                  <Quote className="w-8 h-8 text-[#6AC419]/25 mb-3" />
                  <p className="text-sm sm:text-base text-[#324926] leading-relaxed font-medium">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div className="pt-4 border-t border-[#16290A]/8">
                  <p className="font-display font-bold text-sm text-[#16290A]">
                    {t.name}
                  </p>
                  <p className="text-xs text-[#4B613E] mt-0.5">
                    {t.location} •{" "}
                    <span className="font-semibold text-[#44820C]">{t.product}</span>
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ Accordion */}
      <section className="py-18 sm:py-24 bg-[#FAFBF7]">
        <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-[#FFF7E0] text-[#B45309] text-xs font-bold">
              Merak Edilenler
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-[#16290A]">
              Sıkça Sorulan Sorular
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl bg-white border border-[#16290A]/10 overflow-hidden shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-display font-bold text-sm sm:text-base text-[#16290A]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#6AC419] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-sm text-[#4B613E] leading-relaxed border-t border-[#16290A]/6 pt-4">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. Vibrant Emerald & Honey CTA Banner */}
      <section className="pb-20 sm:pb-24 px-5 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto rounded-[2.25rem] bg-gradient-to-r from-[#67BC16] via-[#57A40F] to-[#3E7A08] text-white p-9 sm:p-14 relative overflow-hidden shadow-2xl shadow-[#6AC419]/25">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 w-80 h-80 rounded-full bg-[#FDE047]/25 blur-[90px]"
          />
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/18 text-[#FEF08A] text-xs font-bold">
                <Sparkles className="w-4 h-4" />
                <span>Ev Kileri &amp; Kurumsal Hediye Kutuları</span>
              </span>
              <h2 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold leading-[1.08]">
                Kırşehir Merkez Mağazamıza Bekleriz!
              </h2>
              <p className="mt-3 text-sm sm:text-base text-lime-50/92 leading-relaxed">
                Tüm yeni mahsul baklagil, tahıl, Kaman cevizi, yayla balı, zeytin ve köy
                ürünlerimizi mağazamızda görerek, tadarak ve dilediğiniz gramajda taze
                tarttırarak alabilirsiniz.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/iletisim"
                className="inline-flex items-center gap-2.5 h-13 px-8 rounded-full bg-[#FBBF24] hover:bg-[#F59E0B] text-[#16290A] font-display font-bold text-sm sm:text-base shadow-lg transition-colors"
              >
                <span>Mağaza Adresi &amp; İletişim</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/galeri"
                className="inline-flex items-center gap-2 h-13 px-7 rounded-full bg-white/15 hover:bg-white/25 border border-white/30 text-white font-display font-bold text-sm sm:text-base transition-colors"
              >
                <span>Mağazamızı Görün</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
