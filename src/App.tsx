import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { ProductsProvider } from "./context/ProductsContext";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { ProductModal } from "./components/ProductModal";
import { HomePage } from "./pages/HomePage";
import { ProductsPage } from "./pages/ProductsPage";
import { StoryPage } from "./pages/StoryPage";
import { HarvestPage } from "./pages/HarvestPage";
import { ContactPage } from "./pages/ContactPage";
import { GalleryPage } from "./pages/GalleryPage";
import { MillPage } from "./pages/MillPage";
import { AdminPage } from "./pages/AdminPage";
import type { Product } from "./data/products";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}

function AppShell() {
  const { pathname } = useLocation();
  const [inspectedProduct, setInspectedProduct] = useState<Product | null>(null);
  const isAdmin = pathname.startsWith("/admin");

  if (isAdmin) {
    return (
      <>
        <ScrollToTop />
        <AdminPage />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBF7] text-[#16290A]">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={<HomePage onInspectProduct={setInspectedProduct} />}
          />
          <Route
            path="/urunler"
            element={<ProductsPage onInspectProduct={setInspectedProduct} />}
          />
          <Route path="/degirmen" element={<MillPage />} />
          <Route path="/galeri" element={<GalleryPage />} />
          <Route path="/hikayemiz" element={<StoryPage />} />
          <Route path="/hasat-takvimi" element={<HarvestPage />} />
          <Route path="/iletisim" element={<ContactPage />} />
          <Route
            path="*"
            element={<HomePage onInspectProduct={setInspectedProduct} />}
          />
        </Routes>
      </main>
      <Footer />
      <ProductModal
        product={inspectedProduct}
        onClose={() => setInspectedProduct(null)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ProductsProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </ProductsProvider>
  );
}
