import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Leaf,
  Nut,
  Sparkles,
  Sun,
  Wheat,
} from "lucide-react";
import { ASSETS, GCS_BASE } from "../data/assets";
import type { ProductCategory } from "../data/products";

interface EditorialHeroProps {
  onSelectCategory?: (cat: ProductCategory) => void;
}

const HERO_SLIDES = [
  {
    id: "hasat",
    src: ASSETS.heroHarvest,
    alt: "Kırşehir güneşli organik bahçe hasadı: bal, Kaman cevizi, kırmızı mercimek, bulgur, kuru fasulye, nar, incir ve taze yeşillikler",
    tag: "2026 Taze Hasat Sofrası",
    position: "object-[center_92%]",
    liftClass: "-translate-y-[6%] sm:-translate-y-[9%]",
  },
  {
    id: "kazan",
    src: `${GCS_BASE}/images/galeri/gercek-01.webp`,
    alt: "Odun ateşinde kara kazanlarda kaynayan yerli Kırşehir bulguru",
    tag: "Gerçek Üretim • Odun Ateşi Kazanları",
    position: "object-[center_78%]",
    liftClass: "-translate-y-[5%] sm:-translate-y-[8%]",
  },
  {
    id: "kurutma",
    src: `${GCS_BASE}/images/galeri/gercek-12.webp`,
    alt: "Kırşehir bahçemizde doğal güneşte beyaz örtülerde kuruyan bulgur",
    tag: "Gerçek Üretim • Güneşte Doğal Kurutma",
    position: "object-center",
    liftClass: "",
  },
  {
    id: "magaza",
    src: `${GCS_BASE}/images/galeri/gercek-16.webp`,
    alt: "Kırşehir Organik Ürünler merkez mağaza showroom görünümü",
    tag: "Kırşehir Merkez Mağazamız",
    position: "object-center",
    liftClass: "",
  },
  {
    id: "bozkir",
    src: ASSETS.kirsehirTerroir,
    alt: "Kırşehir Kaman ceviz bahçeleri ve güneşli Anadolu bozkırı",
    tag: "Kaman & Çiçekdağı Bereketli Toprakları",
    position: "object-center",
    liftClass: "",
  },
];

const SLIDE_DURATION_MS = 5500;

const QUICK_STRIP: {
  category: ProductCategory;
  label: string;
  accent: string;
  icon: typeof Wheat;
}[] = [
  {
    category: "Baklagil & Tahıl",
    label: "Bulgur, Fasulye & Nohut",
    accent: "bg-[#FEF3C7] text-[#B45309]",
    icon: Wheat,
  },
  {
    category: "Kuruyemiş & Ceviz",
    label: "Kaman-1 Cevizi",
    accent: "bg-[#ECFCD8] text-[#44820C]",
    icon: Nut,
  },
  {
    category: "Bal & Pekmez",
    label: "Yayla Balı & Pekmez",
    accent: "bg-[#FFEDD5] text-[#C2410C]",
    icon: Sun,
  },
  {
    category: "Zeytin & Zeytinyağı",
    label: "Köy Zeytini & Zeytinyağı",
    accent: "bg-[#ECFCCB] text-[#3F6212]",
    icon: Droplets,
  },
  {
    category: "Baharat & Kiler",
    label: "Taze Baharat & Tarhana",
    accent: "bg-[#FFE4E6] text-[#BE123C]",
    icon: Sparkles,
  },
];

export function EditorialHero({ onSelectCategory }: EditorialHeroProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const [slideIdx, setSlideIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-advance hero slides cleanly
  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentSlide = HERO_SLIDES[slideIdx];

  const goPrev = () =>
    setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const goNext = () => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);

  const handleJump = (cat: ProductCategory) => {
    if (onSelectCategory) {
      onSelectCategory(cat);
      const target = document.getElementById("katalog-bolumu");
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="bg-[#FAFBF7]">
      <section
        ref={containerRef}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative min-h-[78svh] sm:min-h-[82svh] w-full flex flex-col justify-between overflow-hidden bg-[#142906] text-white"
      >
        {/* Full-bleed Multi-Photo Crossfade & Ken Burns Backdrop — 100% CRISP, LIFTED SUBJECT FRAMING */}
        <motion.div
          style={{ y: bgY }}
          className="absolute inset-0 z-0 will-change-transform"
        >
          <AnimatePresence mode="sync" initial={false}>
            <motion.img
              key={currentSlide.id}
              src={currentSlide.src}
              alt={currentSlide.alt}
              fetchPriority={slideIdx === 0 ? "high" : undefined}
              decoding="async"
              initial={{ opacity: 0, scale: 1.15 }}
              animate={{ opacity: 1, scale: 1.09 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 1.0, ease: "easeInOut" },
                scale: { duration: 6.0, ease: "easeOut" },
              }}
              className={`absolute inset-0 w-full h-[112%] object-cover ${currentSlide.position} ${currentSlide.liftClass}`}
            />
          </AnimatePresence>

          {/* Minimal natural directional vignette ONLY behind text on the left — photos remain sharp & vivid */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0E2005]/70 via-[#0E2005]/28 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E2005]/45 via-transparent to-[#0E2005]/18" />
        </motion.div>

        {/* Crisp High-Contrast Editorial Headline Over Clear Photography */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-24 sm:pb-32">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16290A]/70 backdrop-blur-md border border-[#9CE848]/40 text-xs sm:text-sm font-bold text-[#D5F8A8] shadow-md"
          >
            <Leaf className="w-4 h-4 text-[#9CE848]" />
            <span>Kırşehir Merkez Mağazamızda Satışta • %100 Doğal &amp; Analizli</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-logo-script font-normal text-[clamp(2.85rem,6.5vw,5.4rem)] leading-[1.15] tracking-normal text-white drop-shadow-[0_4px_22px_rgba(0,0,0,0.52)]"
          >
            Kırşehir&apos;in{" "}
            <span className="text-[#B7F370]">Taptaze</span> ve{" "}
            <span className="text-[#FDE047]">Doğal</span> Bereketi Sofranızda.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-5 max-w-2xl text-base sm:text-lg text-white/95 leading-relaxed font-medium drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]"
          >
            Taş değirmen köy bulguru, yarma, fasulye, nohut, mercimek, doğal zeytin ve
            zeytinyağı, taze çekim köy baharatları, Kaman cevizi ve yayla balı —
            doğrudan Kırşehir mağazamızda.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <motion.div whileHover={{ y: -2, scale: 1.02 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/urunler"
                className="inline-flex items-center gap-2.5 h-13 px-8 rounded-full bg-[#78CF20] hover:bg-[#66BA15] text-[#132908] font-display font-bold text-base shadow-[0_12px_30px_rgba(106,196,25,0.38)] transition-colors"
              >
                <span>Ürünlerimizi İncele</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>

            <motion.div whileHover={{ y: -2, scale: 1.02 }} whileTap={{ scale: 0.97 }}>
              <button
                type="button"
                onClick={() => handleJump("Baklagil & Tahıl")}
                className="inline-flex items-center gap-2 h-13 px-7 rounded-full bg-[#FBBF24] hover:bg-[#F59E0B] text-[#16290A] font-display font-bold text-base shadow-[0_10px_28px_rgba(245,158,11,0.3)] transition-colors cursor-pointer"
              >
                <Wheat className="w-5 h-5" />
                <span>Kuru Baklagilleri Gör</span>
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>

        {/* Slide Progress Indicators & Prev/Next Controls */}
        <div className="relative z-10 w-full px-5 sm:px-6 lg:px-8 pb-12 sm:pb-14">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#16290A]/80 backdrop-blur-md text-white text-xs font-semibold shadow-md"
              >
                <span className="w-2 h-2 rounded-full bg-[#9CE848]" />
                <span>{currentSlide.tag}</span>
                <span className="text-[#B7F370] tabular-nums opacity-90">
                  0{slideIdx + 1} / 0{HERO_SLIDES.length}
                </span>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center gap-2">
              {/* Progress Dots */}
              <div className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/88 backdrop-blur-md shadow-sm border border-[#16290A]/8">
                {HERO_SLIDES.map((s, idx) => {
                  const active = idx === slideIdx;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSlideIdx(idx)}
                      aria-label={`Slayt ${idx + 1}: ${s.tag}`}
                      className={`relative h-2 rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${
                        active ? "w-8 bg-[#E0F7C4]" : "w-2 bg-[#16290A]/25 hover:bg-[#6AC419]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          key={`${slideIdx}-${isPaused}`}
                          initial={{ width: "0%" }}
                          animate={{ width: isPaused ? "45%" : "100%" }}
                          transition={{
                            duration: isPaused ? 0.2 : SLIDE_DURATION_MS / 1000,
                            ease: "linear",
                          }}
                          className="absolute inset-y-0 left-0 bg-[#6AC419] rounded-full"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={goPrev}
                aria-label="Önceki görsel"
                className="w-9 h-9 rounded-full bg-white/92 hover:bg-[#78CF20] text-[#16290A] flex items-center justify-center shadow-sm border border-[#16290A]/8 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Sonraki görsel"
                className="w-9 h-9 rounded-full bg-white/92 hover:bg-[#78CF20] text-[#16290A] flex items-center justify-center shadow-sm border border-[#16290A]/8 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Docked Category Quick-Ribbon BELOW Hero Photo so Products & Cauldrons Stay 100% Unobstructed */}
      <div className="relative z-20 -mt-7 px-5 sm:px-6 lg:px-8 pb-4">
        <div className="max-w-7xl mx-auto rounded-3xl bg-white/98 backdrop-blur-xl p-3 sm:p-4 shadow-[0_14px_40px_rgba(22,41,10,0.12)] border border-[#6AC419]/20">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            {QUICK_STRIP.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.category}
                  type="button"
                  onClick={() => handleJump(item.category)}
                  className="group flex items-center gap-3 p-2.5 sm:p-3 rounded-2xl hover:bg-[#F4FDE8] transition-colors text-left cursor-pointer"
                >
                  <span
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${item.accent}`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display font-bold text-xs sm:text-sm text-[#16290A] truncate group-hover:text-[#44820C] transition-colors">
                      {item.label}
                    </p>
                    <p className="text-[11px] font-medium text-[#4B613E] truncate">
                      {item.category}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
