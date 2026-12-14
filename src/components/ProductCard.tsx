import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Eye, MapPin, Store } from "lucide-react";
import type { Product, ProductCategory } from "../data/products";

interface ProductCardProps {
  product: Product;
  onInspect: (product: Product) => void;
}

const CATEGORY_STYLES: Record<Exclude<ProductCategory, "Tümü">, string> = {
  "Baklagil & Tahıl": "bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]",
  "Zeytin & Zeytinyağı": "bg-[#ECFCCB] text-[#3F6212] border-[#D9F99D]",
  "Baharat & Kiler": "bg-[#FFE4E6] text-[#BE123C] border-[#FECDD3]",
  "Kuruyemiş & Ceviz": "bg-[#ECFCD8] text-[#44820C] border-[#D5F8A8]",
  "Bal & Pekmez": "bg-[#FFEDD5] text-[#C2410C] border-[#FED7AA]",
  "Süt & Kahvaltılık": "bg-[#E0F2FE] text-[#0369A1] border-[#BAE6FD]",
  "Soğuk Sıkım Yağ": "bg-[#F0FDF4] text-[#15803D] border-[#BBF7D0]",
};

export function ProductCard({ product, onInspect }: ProductCardProps) {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);

  const currentVariant = product.variants[selectedVariantIdx] || product.variants[0];
  const catStyle = CATEGORY_STYLES[product.category];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ type: "spring", stiffness: 280, damping: 24 }}
      whileHover={{ y: -4 }}
      className="group flex flex-col rounded-3xl bg-white border border-[#16290A]/8 overflow-hidden shadow-[0_6px_26px_rgba(22,41,10,0.05)] hover:shadow-[0_20px_48px_rgba(106,196,25,0.16)] hover:border-[#6AC419]/40 transition-all duration-300"
    >
      {/* Product Photo */}
      <div className="relative aspect-[4/4.6] w-full overflow-hidden bg-[#F4FBE9]">
        <button
          type="button"
          onClick={() => onInspect(product)}
          aria-label={`${product.name} detaylarını incele`}
          className="block w-full h-full text-left cursor-pointer focus:outline-none"
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </button>

        {/* Top Category Badge & Quick View */}
        <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold border shadow-sm backdrop-blur-md ${catStyle}`}
          >
            {product.badge || product.category}
          </span>

          <button
            type="button"
            onClick={() => onInspect(product)}
            aria-label={`${product.name} hızlı bakış`}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/92 hover:bg-[#78CF20] text-[#16290A] hover:text-[#132908] shadow-md transition-colors cursor-pointer"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Product Body */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#44820C]">
            <span className="inline-flex items-center gap-1 truncate">
              <MapPin className="w-3.5 h-3.5 text-[#6AC419] shrink-0" />
              {product.origin}
            </span>
            <span className="text-[#4B613E] font-medium shrink-0">
              {product.harvestSeason}
            </span>
          </div>

          <h3 className="mt-2 font-display text-xl font-bold text-[#16290A] leading-snug">
            <button
              type="button"
              onClick={() => onInspect(product)}
              className="text-left hover:text-[#44820C] transition-colors cursor-pointer"
            >
              {product.name}
            </button>
          </h3>

          <p className="mt-1.5 text-sm text-[#4B613E] leading-relaxed line-clamp-2">
            {product.subtitle}
          </p>

          {/* Gramaj / Ambalaj Options */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {product.variants.map((variant, i) => {
              const active = i === selectedVariantIdx;
              return (
                <button
                  key={variant.label}
                  type="button"
                  onClick={() => setSelectedVariantIdx(i)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                    active
                      ? "bg-[#EFFCE0] text-[#44820C] border-[#6AC419]"
                      : "bg-[#FAFBF7] text-[#4B613E] border-[#16290A]/12 hover:border-[#6AC419]/50"
                  }`}
                >
                  {variant.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* In-Store Availability & Detail CTA */}
        <div className="pt-4 border-t border-[#16290A]/8 flex items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#44820C]">
              <Store className="w-3.5 h-3.5 text-[#6AC419]" />
              <span>Mağazamızda Satışta</span>
            </span>
            <span className="block font-display text-xl font-extrabold text-[#16290A] tabular-nums mt-0.5">
              {currentVariant.price.toLocaleString("tr-TR")} ₺
            </span>
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => onInspect(product)}
            className="inline-flex items-center gap-1.5 h-11 px-5 rounded-full bg-[#78CF20] hover:bg-[#66BA15] text-[#132908] text-sm font-bold shadow-[0_6px_18px_rgba(106,196,25,0.28)] transition-colors cursor-pointer"
          >
            <span>İncele</span>
            <ArrowUpRight className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
