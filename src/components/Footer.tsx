import { Link } from "react-router-dom";
import { ArrowUpRight, Instagram, MapPin, Phone, ShieldCheck } from "lucide-react";
import { ASSETS } from "../data/assets";

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-[#1A3608] via-[#244A0B] to-[#142906] text-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-white/15">
          {/* Brand */}
          <div className="lg:col-span-5 space-y-5">
            <Link to="/" className="inline-block bg-white/95 px-4 py-2.5 rounded-2xl shadow-lg">
              <img
                src={ASSETS.logo}
                alt="Kırşehir Organik Ürünler"
                loading="lazy"
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-lime-50/85 leading-relaxed max-w-md">
              Kaman, Mucur, Çiçekdağı ve Boztepe köylerindeki aile üreticileriyle
              aracısız çalışıyor; Kırşehir&apos;in en taze bakliyat, tahıl, ceviz, yayla
              balı ve köy ürünlerini canlı ve katkısız haliyle sofralarınıza taşıyoruz.
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/12 border border-white/20 text-xs font-semibold text-[#D5F8A8]">
              <ShieldCheck className="w-4 h-4 text-[#9CE848]" />
              <span>Kaya Un Değirmeni • 1960&apos;tan Günümüze</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-[#FDE047]">
              Hızlı Menü
            </h3>
            <ul className="space-y-2.5 text-sm font-medium text-lime-50/85">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Ana Sayfa
                </Link>
              </li>
              <li>
                <Link to="/urunler" className="hover:text-white transition-colors">
                  Tüm Ürünler
                </Link>
              </li>
              <li>
                <Link to="/degirmen" className="hover:text-white transition-colors">
                  Taş Değirmen Hizmeti
                </Link>
              </li>
              <li>
                <Link to="/galeri" className="hover:text-white transition-colors">
                  Üretim &amp; Mağaza Galerisi
                </Link>
              </li>
              <li>
                <Link to="/hikayemiz" className="hover:text-white transition-colors">
                  Hikayemiz
                </Link>
              </li>
              <li>
                <Link to="/hasat-takvimi" className="hover:text-white transition-colors">
                  Hasat Takvimi
                </Link>
              </li>
              <li>
                <Link to="/iletisim" className="hover:text-white transition-colors">
                  İletişim
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-[#FDE047]">
              Kategoriler
            </h3>
            <ul className="space-y-2.5 text-sm text-lime-50/80">
              <li>
                <Link to="/urunler" className="hover:text-white transition-colors">
                  Bulgur &amp; Yarma
                </Link>
              </li>
              <li>
                <Link to="/urunler" className="hover:text-white transition-colors">
                  Fasulye, Nohut &amp; Mercimek
                </Link>
              </li>
              <li>
                <Link to="/urunler" className="hover:text-white transition-colors">
                  Kaman-1 Cevizi
                </Link>
              </li>
              <li>
                <Link to="/urunler" className="hover:text-white transition-colors">
                  Yayla Balı &amp; Pekmez
                </Link>
              </li>
              <li>
                <Link to="/urunler" className="hover:text-white transition-colors">
                  Yayık Tereyağı &amp; Yağlar
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-[#FDE047]">
              Kırşehir Merkez Mağaza
            </h3>
            <ul className="space-y-3 text-sm text-lime-50/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#9CE848] shrink-0 mt-0.5" />
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Kayaba%C5%9F%C4%B1+Mah.+334.+Sok.+Belediye+Ekmek+F%C4%B1r%C4%B1n%C4%B1+Arkas%C4%B1+K%C4%B1r%C5%9Fehir"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Kayabaşı Mah. 334. Sok. Belediye Ekmek Fırını Arkası, Kırşehir
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#9CE848] shrink-0" />
                <a href="tel:+905464777608" className="hover:text-white tabular-nums">
                  +90 (546) 477 76 08
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Instagram className="w-4 h-4 text-[#9CE848] shrink-0" />
                <a
                  href="https://www.instagram.com/kirsehirorganikurunler"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  @kirsehirorganikurunler
                </a>
              </li>
            </ul>
            <Link
              to="/iletisim"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FDE047] hover:text-white pt-1"
            >
              <span>Adres, Yol Tarifi &amp; İletişim</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-lime-100/75">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <p>© {new Date().getFullYear()} Kırşehir Organik Ürünler. Tüm hakları saklıdır.</p>
            <span className="hidden sm:inline opacity-40">•</span>
            <p>Pazartesi — Cumartesi 08:30 – 19:00</p>
          </div>

          <div className="flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 backdrop-blur-sm transition-colors hover:border-white/30 hover:bg-white/[0.1] shrink-0">
            <span className="font-semibold text-lime-50/80">Tasarım:</span>
            <a
              href="https://kirsehirwebdesign.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center transition-transform hover:scale-105"
              title="Kırşehir Web Design — Web Tasarım & Dijital Çözümler"
            >
              <img
                src={ASSETS.agencyLogo}
                alt="Kırşehir Web Design"
                loading="lazy"
                className="h-5 sm:h-6 w-auto object-contain"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
