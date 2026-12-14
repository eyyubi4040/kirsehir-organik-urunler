import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  Expand,
  X,
} from "lucide-react";
import {
  REAL_GALLERY,
  type GalleryCategory,
  type RealGalleryPhoto,
} from "../data/assets";

const GALLERY_CATS: GalleryCategory[] = [
  "Tümü",
  "Üretim & Güneşte Kurutma",
  "Mağaza & Showroom",
  "Raflar, Zeytin & Baharat",
];

interface RealGallerySectionProps {
  showAll?: boolean;
}

export function RealGallerySection({ showAll = false }: RealGallerySectionProps) {
  const [activeCat, setActiveCat] = useState<GalleryCategory>("Tümü");
  const [expanded, setExpanded] = useState(showAll);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const filtered =
    activeCat === "Tümü"
      ? REAL_GALLERY
      : REAL_GALLERY.filter((p) => p.category === activeCat);

  const visiblePhotos =
    expanded || activeCat !== "Tümü" ? filtered : filtered.slice(0, 10);

  const currentPhoto: RealGalleryPhoto | null =
    lightboxIdx !== null ? visiblePhotos[lightboxIdx] || null : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (currentPhoto) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [currentPhoto]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setLightboxIdx((i) =>
          i === null ? null : (i + 1) % visiblePhotos.length
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIdx((i) =>
          i === null
            ? null
            : (i - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, visiblePhotos.length]);

  return (
    <section className="py-18 sm:py-24 bg-white border-y border-[#16290A]/8">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFFCE0] text-[#44820C] text-xs font-bold">
              <Camera className="w-4 h-4 text-[#6AC419]" />
              <span>%100 Gerçek Üretim &amp; Mağaza Fotoğraflarımız</span>
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold text-[#16290A] tracking-tight leading-tight">
              Kazan Başından{" "}
              <span className="text-[#6AC419]">Kırşehir Mağazamıza</span> Gerçek
              Kareler
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4B613E] leading-relaxed">
              Odun ateşinde kaynayan bulgur kazanlarımız, bahçede güneşte kuruyan
              altın sarısı buğdaylarımız, hijyenik bakliyat silolarımız ve Kırşehir
              merkez showroomumuzdan filtre kullanılmamış gerçek görüntüler.
            </p>
          </div>

          {!showAll && (
            <Link
              to="/galeri"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#44820C] hover:text-[#6AC419] shrink-0 group"
            >
              <span>Tüm 20 Fotoğrafı Galeri Sayfasında Gör</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          )}
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {GALLERY_CATS.map((cat) => {
            const active = activeCat === cat;
            const count =
              cat === "Tümü"
                ? REAL_GALLERY.length
                : REAL_GALLERY.filter((p) => p.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCat(cat);
                  setLightboxIdx(null);
                }}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                  active
                    ? "bg-[#78CF20] text-[#132908] shadow-sm"
                    : "bg-[#F4FBE9] text-[#3B522E] hover:bg-[#EFFCE0]"
                }`}
              >
                {cat}{" "}
                <span className="opacity-75 tabular-nums ml-1">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Responsive Vibrant Photo Mosaic */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {visiblePhotos.map((photo, idx) => {
            const isHeroTile = activeCat === "Tümü" && (idx === 0 || idx === 6);
            return (
              <motion.button
                key={photo.id}
                type="button"
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4 }}
                onClick={() => setLightboxIdx(idx)}
                className={`group relative overflow-hidden rounded-3xl bg-[#F4FBE9] border border-[#16290A]/8 shadow-sm hover:shadow-xl hover:border-[#6AC419]/50 transition-all text-left cursor-pointer ${
                  isHeroTile
                    ? "col-span-2 aspect-[16/10]"
                    : "aspect-[4/4.2]"
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#142906]/85 via-[#142906]/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-[#16290A] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <Expand className="w-4 h-4" />
                </span>

                <div className="absolute bottom-3.5 inset-x-3.5 sm:bottom-4 sm:inset-x-4 text-white">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#78CF20] text-[#132908] text-[10px] font-extrabold mb-1.5">
                    {photo.category}
                  </span>
                  <h3 className="font-display font-bold text-xs sm:text-sm md:text-base leading-snug line-clamp-2">
                    {photo.title}
                  </h3>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Expand Remaining Photos Inline on Home */}
        {!showAll && !expanded && activeCat === "Tümü" && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="inline-flex items-center gap-2.5 h-12 px-8 rounded-full bg-[#EFFCE0] hover:bg-[#78CF20] text-[#16290A] font-display font-bold text-sm border border-[#6AC419]/35 transition-colors cursor-pointer"
            >
              <span>Kalan {REAL_GALLERY.length - 10} Gerçek Fotoğrafı Daha Aç</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Native Accessible Full-Screen Lightbox Dialog */}
      <dialog
        ref={dialogRef}
        onClose={() => setLightboxIdx(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setLightboxIdx(null);
        }}
        className="m-auto w-[min(95vw,1040px)] max-h-[92svh] p-0 rounded-3xl bg-[#142906] text-white shadow-2xl border border-white/15 overflow-hidden"
      >
        {currentPhoto && lightboxIdx !== null && (
          <div className="flex flex-col">
            <div className="relative bg-black/50 flex items-center justify-center max-h-[72svh] overflow-hidden">
              <img
                src={currentPhoto.src}
                alt={currentPhoto.title}
                className="max-h-[72svh] w-auto max-w-full object-contain"
              />

              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Kapat"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#16290A] flex items-center justify-center shadow-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setLightboxIdx(
                    (lightboxIdx - 1 + visiblePhotos.length) %
                      visiblePhotos.length
                  )
                }
                aria-label="Önceki fotoğraf"
                className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-[#78CF20] text-[#16290A] flex items-center justify-center shadow-lg transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((lightboxIdx + 1) % visiblePhotos.length)
                }
                aria-label="Sonraki fotoğraf"
                className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-[#78CF20] text-[#16290A] flex items-center justify-center shadow-lg transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 bg-[#1A3608] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#78CF20] text-[#132908] text-[11px] font-extrabold mb-1.5">
                  {currentPhoto.category}
                </span>
                <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                  {currentPhoto.title}
                </h3>
                <p className="text-xs sm:text-sm text-lime-50/85 mt-1">
                  {currentPhoto.caption}
                </p>
              </div>
              <span className="text-xs font-bold text-[#B7F370] tabular-nums shrink-0">
                {lightboxIdx + 1} / {visiblePhotos.length}
              </span>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
