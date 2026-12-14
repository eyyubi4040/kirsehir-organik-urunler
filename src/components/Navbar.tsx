import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin, Menu, Phone, X } from "lucide-react";
import { ASSETS } from "../data/assets";

const NAV_LINKS = [
  { to: "/", label: "Ana Sayfa" },
  { to: "/urunler", label: "Ürünler" },
  { to: "/degirmen", label: "Değirmen" },
  { to: "/galeri", label: "Üretim & Mağaza" },
  { to: "/hikayemiz", label: "Hikayemiz" },
  { to: "/iletisim", label: "İletişim" },
];

export function Navbar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 inset-x-0 z-40 transition-all duration-300 bg-white/95 backdrop-blur-xl border-b ${
        scrolled
          ? "border-[#6AC419]/20 shadow-[0_8px_32px_rgba(22,41,10,0.08)] py-2"
          : "border-[#16290A]/8 py-3"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Prominent Restored Pistachio Logo */}
        <Link
          to="/"
          aria-label="Kırşehir Organik Ürünler Ana Sayfa"
          className="relative flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6AC419] rounded-xl"
        >
          <img
            src={ASSETS.logo}
            alt="Kırşehir Organik Ürünler"
            className="h-14 sm:h-16 w-auto object-contain transition-transform duration-300 hover:scale-[1.02]"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Ana menü" className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`relative px-3.5 py-2.5 rounded-full text-sm font-semibold transition-colors ${
                  active
                    ? "text-[#44820C]"
                    : "text-[#3B522E] hover:text-[#6AC419]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="vibrant-nav-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-[#EFFCE0] border border-[#6AC419]/25 -z-10"
                  />
                )}
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right In-Store Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <a
            href="tel:+905464777608"
            className="hidden xl:inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#FFF7E0] text-[#9A5B04] hover:bg-[#FEF0C3] text-xs font-bold transition-colors tabular-nums"
          >
            <Phone className="w-3.5 h-3.5 text-[#D97706]" />
            <span>+90 (546) 477 76 08</span>
          </a>

          <motion.div whileHover={{ y: -1, scale: 1.02 }} whileTap={{ scale: 0.96 }}>
            <Link
              to="/iletisim"
              className="inline-flex items-center gap-2 h-11 px-4 sm:px-5 rounded-full bg-[#78CF20] hover:bg-[#66BA15] text-[#132908] text-xs sm:text-sm font-bold shadow-[0_6px_20px_rgba(106,196,25,0.3)] transition-colors"
            >
              <MapPin className="w-4 h-4" />
              <span>Mağazamız</span>
            </Link>
          </motion.div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Menüyü kapat" : "Menüyü aç"}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#EFFCE0] text-[#44820C] hover:bg-[#E0F7C4] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden overflow-hidden bg-white border-t border-[#6AC419]/15"
          >
            <div className="px-6 py-5 flex flex-col gap-2">
              {NAV_LINKS.map((item) => {
                const active = pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`px-4 py-3 rounded-2xl text-base font-semibold transition-colors ${
                      active
                        ? "bg-[#78CF20] text-[#132908]"
                        : "text-[#16290A] hover:bg-[#EFFCE0]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="pt-4 mt-2 border-t border-[#16290A]/8 flex items-center justify-between text-sm">
                <span className="text-[#4B613E] font-medium">Kırşehir Merkez Mağaza</span>
                <a
                  href="tel:+905464777608"
                  className="font-bold text-[#44820C] tabular-nums"
                >
                  +90 (546) 477 76 08
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
