import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { PRODUCTS as DEFAULT_PRODUCTS, type Product } from "../data/products";

interface ProductsContextValue {
  products: Product[];
  loading: boolean;
  refreshProducts: () => Promise<void>;
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
}

const ProductsContext = createContext<ProductsContextValue | null>(null);

export function ProductsProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(DEFAULT_PRODUCTS);
  const [loading, setLoading] = useState(true);

  const refreshProducts = useCallback(async () => {
    try {
      const res = await fetch("/api/products", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      if (data?.ok && Array.isArray(data.products) && data.products.length > 0) {
        setProducts(data.products);
      }
    } catch {
      // Keep default catalog when API is unreachable
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshProducts();
  }, [refreshProducts]);

  return (
    <ProductsContext.Provider
      value={{ products, loading, refreshProducts, setProducts }}
    >
      {children}
    </ProductsContext.Provider>
  );
}

export function useProducts() {
  const ctx = useContext(ProductsContext);
  if (!ctx) throw new Error("useProducts must be used within ProductsProvider");
  return ctx;
}
