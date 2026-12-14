import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal, Sprout } from "lucide-react";
import { ProductCard } from "../components/ProductCard";
import {
  CATEGORIES,
  type Product,
  type ProductCategory,
} from "../data/products";
import { useProducts } from "../context/ProductsContext";

interface ProductsPageProps {
  onInspectProduct: (product: Product) => void;
}

export function ProductsPage({ onInspectProduct }: ProductsPageProps) {
  const { products } = useProducts();
  const [category, setCategory] = useState<ProductCategory>("Tümü");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">(
    "featured"
  );

  const visibleProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = products.filter((p) => {
      const catMatch = category === "Tümü" || p.category === category;
      const textMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.origin.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });

    if (sortBy === "price-asc") {
      return [...filtered].sort((a, b) => a.variants[0].price - b.variants[0].price);
    }
    if (sortBy === "price-desc") {
      return [...filtered].sort((a, b) => b.variants[0].price - a.variants[0].price);
    }
    return filtered;
  }, [products, category, query, sortBy]);

  return (
    <div className="pt-12 pb-24 min-h-screen bg-[#FAFBF7] text-[#16290A]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Vibrant Header Banner */}
        <div className="rounded-3xl bg-gradient-to-r from-[#EFFCE0] via-[#FAFBF7] to-[#FFF7E0] border border-[#6AC419]/15 p-8 sm:p-10 mb-8">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#44820C] text-xs font-bold shadow-xs">
            <Sprout className="w-4 h-4 text-[#6AC419]" />
            <span>Kırşehir Organik Kiler • {products.length} Doğal Ürün</span>
          </span>
          <h1 className="mt-4 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#16290A]">
            Doğal Ürünler &amp; <span className="text-[#6AC419]">Kuru Baklagiller</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#4B613E] leading-relaxed">
            Taş değirmen bulguru, dövme yarma, yerli dermason fasulye, koçbaşı nohut,
            köy mercimeği, Kaman cevizi, yayla balı ve soğuk sıkım yağlar.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              const count =
                cat === "Tümü"
                  ? products.length
                  : products.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? "bg-[#78CF20] text-[#132908] shadow-md shadow-[#6AC419]/25"
                      : "bg-white border border-[#16290A]/10 text-[#3B522E] hover:border-[#6AC419]"
                  }`}
                >
                  {cat} <span className="opacity-80 tabular-nums ml-1">({count})</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-[#4B613E] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Bulgur, fasulye, nohut, ceviz..."
                className="h-11 w-full sm:w-64 pl-10 pr-4 rounded-full bg-white border border-[#16290A]/15 text-sm focus:outline-none focus:border-[#6AC419]"
              />
            </div>

            <div className="relative inline-flex items-center">
              <SlidersHorizontal className="w-4 h-4 text-[#4B613E] absolute left-3.5 pointer-events-none" />
              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as "featured" | "price-asc" | "price-desc")
                }
                aria-label="Sıralama"
                className="h-11 pl-10 pr-8 rounded-full bg-white border border-[#16290A]/15 text-sm font-semibold text-[#16290A] focus:outline-none focus:border-[#6AC419] cursor-pointer"
              >
                <option value="featured">Önerilen Sıralama</option>
                <option value="price-asc">Fiyat: Artan</option>
                <option value="price-desc">Fiyat: Azalan</option>
              </select>
            </div>
          </div>
        </div>

        {/* Grid */}
        {visibleProducts.length === 0 ? (
          <div className="py-20 text-center rounded-3xl bg-white border border-[#16290A]/10">
            <p className="font-display text-2xl font-bold text-[#16290A]">
              Aradığınız kritere uygun ürün bulunamadı.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory("Tümü");
                setQuery("");
              }}
              className="mt-4 h-11 px-6 rounded-full bg-[#78CF20] text-[#132908] text-sm font-bold cursor-pointer"
            >
              Tüm Ürünleri Göster
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7"
          >
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onInspect={onInspectProduct}
              />
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
