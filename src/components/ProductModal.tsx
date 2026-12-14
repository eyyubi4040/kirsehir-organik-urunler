import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Check, MapPin, MessageCircle, ShieldCheck, Store, X } from "lucide-react";
import type { Product } from "../data/products";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selectedIdx, setSelectedIdx] = useState(0);

  useEffect(() => {
    setSelectedIdx(0);
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (product) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [product]);

  if (!product) {
    return <dialog ref={dialogRef} className="hidden" />;
  }

  const currentVariant = product.variants[selectedIdx] || product.variants[0];
  const whatsappText = `Merhaba Kırşehir Organik Ürünler, mağazanızdaki "${product.name}" (${currentVariant.label}) ürünü hakkında bilgi almak istiyorum.`;
  const whatsappUrl = `https://wa.me/905464777608?text=${encodeURIComponent(
    whatsappText
  )}`;

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="m-auto w-[min(94vw,880px)] max-h-[90svh] p-0 rounded-3xl bg-white text-[#16290A] shadow-2xl border border-[#6AC419]/25 overflow-y-auto"
    >
      <div className="grid grid-cols-1 md:grid-cols-12">
        {/* Image */}
        <div className="md:col-span-5 relative bg-[#F4FBE9] min-h-[280px] md:min-h-[480px]">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="md:hidden absolute top-4 right-4 w-10 h-10 rounded-full bg-white text-[#16290A] flex items-center justify-center shadow cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Details */}
        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFFCE0] text-[#44820C] text-xs font-bold">
                  <MapPin className="w-3.5 h-3.5" />
                  {product.origin} • {product.harvestSeason}
                </span>
                <h2 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-[#16290A] leading-tight">
                  {product.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Pencereyi kapat"
                className="hidden md:inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#F4FBE9] hover:bg-[#EFFCE0] text-[#16290A] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="mt-4 text-sm text-[#4B613E] leading-relaxed">
              {product.description}
            </p>

            {/* Tasting Notes */}
            <div className="mt-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#4B613E] mb-2">
                Lezzet &amp; Doku Özellikleri
              </p>
              <div className="flex flex-wrap gap-2">
                {product.tastingNotes.map((note) => (
                  <span
                    key={note}
                    className="px-3 py-1 rounded-full bg-[#FFF7E0] text-[#9A5B04] text-xs font-semibold"
                  >
                    {note}
                  </span>
                ))}
              </div>
            </div>

            {/* Quality Checks */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5 p-3.5 rounded-2xl bg-[#F4FDE8] border border-[#6AC419]/20">
              {product.certifications.map((cert) => (
                <div
                  key={cert}
                  className="flex items-center gap-1.5 text-xs font-semibold text-[#44820C]"
                >
                  <ShieldCheck className="w-4 h-4 shrink-0 text-[#6AC419]" />
                  <span>{cert}</span>
                </div>
              ))}
            </div>

            {/* Variants */}
            <div className="mt-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#4B613E] mb-2.5">
                Mağaza Gramaj Seçenekleri
              </p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant, idx) => {
                  const active = idx === selectedIdx;
                  return (
                    <button
                      key={variant.label}
                      type="button"
                      onClick={() => setSelectedIdx(idx)}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold border transition-all cursor-pointer tabular-nums ${
                        active
                          ? "bg-[#78CF20] text-[#132908] border-[#6AC419] shadow-sm"
                          : "bg-[#FAFBF7] text-[#16290A] border-[#16290A]/15 hover:border-[#6AC419]"
                      }`}
                    >
                      {active && <Check className="w-3.5 h-3.5" />}
                      <span>{variant.label}</span>
                      <span className="opacity-85">
                        ({variant.price.toLocaleString("tr-TR")} ₺)
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-[#16290A]/10 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div className="tabular-nums">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#44820C]">
                  <Store className="w-3.5 h-3.5 text-[#6AC419]" />
                  Kırşehir Merkez Mağaza Fiyatı
                </span>
                <p className="font-display text-3xl font-extrabold text-[#16290A]">
                  {currentVariant.price.toLocaleString("tr-TR")} ₺
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-[#78CF20] hover:bg-[#66BA15] text-[#132908] text-sm font-bold shadow-lg shadow-[#6AC419]/25 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp&apos;tan Sor</span>
                </a>
                <Link
                  to="/iletisim"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 h-12 px-5 rounded-full bg-[#FFF7E0] hover:bg-[#FEF0C3] text-[#9A5B04] text-sm font-bold transition-colors"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Mağaza Adresi</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}
