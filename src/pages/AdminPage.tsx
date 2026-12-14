import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  Cloud,
  Edit3,
  ImagePlus,
  Loader2,
  Lock,
  LogOut,
  Plus,
  Save,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { ASSETS } from "../data/assets";
import {
  CATEGORIES,
  type Product,
  type ProductCategory,
  type ProductVariant,
} from "../data/products";
import { useProducts } from "../context/ProductsContext";

type EditableCategory = Exclude<ProductCategory, "Tümü">;

const PRODUCT_CATEGORIES: EditableCategory[] = CATEGORIES.filter(
  (c): c is EditableCategory => c !== "Tümü"
);

interface FormState {
  id: string | null;
  name: string;
  subtitle: string;
  category: EditableCategory;
  origin: string;
  harvestSeason: string;
  badge: string;
  description: string;
  image: string;
  variants: { label: string; price: string }[];
}

const EMPTY_FORM: FormState = {
  id: null,
  name: "",
  subtitle: "",
  category: "Baklagil & Tahıl",
  origin: "Kırşehir Merkez",
  harvestSeason: "2026 Yeni Mahsul",
  badge: "Yeni Ürün",
  description: "",
  image: ASSETS.products.bulgur,
  variants: [{ label: "1 kg", price: "" }],
};

export function AdminPage() {
  const { products, refreshProducts, setProducts } = useProducts();

  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  // Filters
  const [search, setSearch] = useState("");
  const [activeCat, setActiveCat] = useState<ProductCategory>("Tümü");

  // Inline quick price draft map: productId -> ProductVariant[]
  const [priceDrafts, setPriceDrafts] = useState<Record<string, ProductVariant[]>>({});
  const [savingId, setSavingId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Add / Edit modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [formError, setFormError] = useState<string | null>(null);
  const [submittingForm, setSubmittingForm] = useState(false);
  const [uploadingImg, setUploadingImg] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  useEffect(() => {
    fetch("/api/admin/me", { credentials: "same-origin" })
      .then((r) => r.json())
      .then((d) => {
        setAuthenticated(Boolean(d?.authenticated));
      })
      .catch(() => {})
      .finally(() => setAuthChecked(true));
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (modalOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [modalOpen]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoggingIn(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (res.ok && data?.ok) {
        setAuthenticated(true);
        setPassword("");
        await refreshProducts();
      } else {
        setLoginError(data?.error || "Şifre hatalı.");
      }
    } catch {
      setLoginError("Sunucuya bağlanılamadı.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST", credentials: "same-origin" });
    setAuthenticated(false);
  };

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      const catOk = activeCat === "Tümü" || p.category === activeCat;
      const textOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.origin.toLowerCase().includes(q);
      return catOk && textOk;
    });
  }, [products, search, activeCat]);

  const getProductVariants = (product: Product): ProductVariant[] => {
    return priceDrafts[product.id] || product.variants;
  };

  const isPriceDirty = (product: Product): boolean => {
    const draft = priceDrafts[product.id];
    if (!draft) return false;
    return JSON.stringify(draft) !== JSON.stringify(product.variants);
  };

  const updateDraftPrice = (product: Product, variantIdx: number, rawVal: string) => {
    const num = Math.max(0, Number(rawVal.replace(/[^0-9]/g, "")) || 0);
    const base = getProductVariants(product).map((v) => ({ ...v }));
    base[variantIdx].price = num;
    setPriceDrafts((prev) => ({ ...prev, [product.id]: base }));
  };

  const handleSaveQuickPrice = async (product: Product) => {
    const draft = priceDrafts[product.id];
    if (!draft) return;
    if (draft.some((v) => !v.price || v.price <= 0)) {
      showToast("Lütfen 0'dan büyük geçerli bir fiyat girin.");
      return;
    }

    setSavingId(product.id);
    try {
      const res = await fetch(`/api/admin/products/${encodeURIComponent(product.id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ variants: draft }),
      });
      const data = await res.json();
      if (res.ok && data?.ok) {
        setProducts((prev) =>
          prev.map((p) => (p.id === product.id ? data.product : p))
        );
        setPriceDrafts((prev) => {
          const next = { ...prev };
          delete next[product.id];
          return next;
        });
        showToast(`"${product.name}" fiyatı güncellendi!`);
      } else {
        showToast(data?.error || "Fiyat kaydedilemedi.");
      }
    } catch {
      showToast("Bağlantı hatası oluştu.");
    } finally {
      setSavingId(null);
    }
  };

  const openAddModal = () => {
    setForm(EMPTY_FORM);
    setFormError(null);
    setModalOpen(true);
  };

  const openEditModal = (product: Product) => {
    setForm({
      id: product.id,
      name: product.name,
      subtitle: product.subtitle,
      category: product.category,
      origin: product.origin,
      harvestSeason: product.harvestSeason,
      badge: product.badge || "",
      description: product.description,
      image: product.image,
      variants: product.variants.map((v) => ({
        label: v.label,
        price: String(v.price),
      })),
    });
    setFormError(null);
    setModalOpen(true);
  };

  const handleImageUpload = async (file: File) => {
    setUploadingImg(true);
    setFormError(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        credentials: "same-origin",
        body: fd,
      });
      const data = await res.json();
      if (res.ok && data?.ok && data.url) {
        setForm((prev) => ({ ...prev, image: data.url }));
        showToast("Görsel Google Cloud'a yüklendi!");
      } else {
        setFormError(data?.error || "Görsel yüklenemedi.");
      }
    } catch {
      setFormError("Görsel yüklenirken bağlantı hatası oluştu.");
    } finally {
      setUploadingImg(false);
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const cleanVariants = form.variants
      .map((v) => ({
        label: v.label.trim(),
        price: Math.round(Number(v.price) || 0),
      }))
      .filter((v) => v.label && v.price > 0);

    if (!form.name.trim()) {
      setFormError("Lütfen ürün adını girin.");
      return;
    }
    if (cleanVariants.length === 0) {
      setFormError("En az bir gramaj ve 0'dan büyük fiyat ekleyin.");
      return;
    }

    setSubmittingForm(true);
    try {
      const isEdit = Boolean(form.id);
      const url = isEdit
        ? `/api/admin/products/${encodeURIComponent(form.id!)}`
        : "/api/admin/products";

      const res = await fetch(url, {
        method: isEdit ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({
          name: form.name.trim(),
          subtitle: form.subtitle.trim(),
          category: form.category,
          origin: form.origin.trim(),
          harvestSeason: form.harvestSeason.trim(),
          badge: form.badge.trim(),
          description: form.description.trim(),
          image: form.image.trim(),
          variants: cleanVariants,
        }),
      });
      const data = await res.json();
      if (res.ok && data?.ok) {
        if (isEdit) {
          setProducts((prev) =>
            prev.map((p) => (p.id === form.id ? data.product : p))
          );
          showToast(`"${data.product.name}" güncellendi!`);
        } else {
          setProducts((prev) => [data.product, ...prev]);
          showToast(`"${data.product.name}" eklendi ve yayına alındı!`);
        }
        setModalOpen(false);
      } else {
        setFormError(data?.error || "Kaydedilemedi.");
      }
    } catch {
      setFormError("Sunucuya ulaşılamadı.");
    } finally {
      setSubmittingForm(false);
    }
  };

  const handleDelete = async (product: Product) => {
    const confirmed = window.confirm(
      `"${product.name}" ürününü katalogdan silmek istediğinize emin misiniz?`
    );
    if (!confirmed) return;

    try {
      const res = await fetch(`/api/admin/products/${encodeURIComponent(product.id)}`, {
        method: "DELETE",
        credentials: "same-origin",
      });
      const data = await res.json();
      if (res.ok && data?.ok) {
        setProducts((prev) => prev.filter((p) => p.id !== product.id));
        showToast(`"${product.name}" silindi.`);
      } else {
        showToast(data?.error || "Silinemedi.");
      }
    } catch {
      showToast("Bağlantı hatası.");
    }
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#FAFBF7] flex items-center justify-center">
        <Loader2 className="w-7 h-7 animate-spin text-[#6AC419]" />
      </div>
    );
  }

  // ─── LOGIN SCREEN ──────────────────────────────────────────────────────────
  if (!authenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#F4FDE8] via-[#FAFBF7] to-[#FFF9EB] flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-md rounded-3xl bg-white p-8 sm:p-10 shadow-2xl border border-[#6AC419]/20">
          <div className="text-center space-y-3">
            <img
              src={ASSETS.logo}
              alt="Kırşehir Organik Ürünler"
              className="h-16 w-auto mx-auto object-contain"
            />
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFFCE0] text-[#44820C] text-xs font-bold">
              <Lock className="w-3.5 h-3.5" />
              <span>Ürün &amp; Fiyat Yönetim Paneli</span>
            </div>
            <h1 className="font-display text-2xl font-extrabold text-[#16290A]">
              Yönetici Girişi
            </h1>
          </div>

          <form onSubmit={handleLogin} className="mt-7 space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#16290A] mb-2">
                Yönetici Şifresi
              </label>
              <input
                type="password"
                required
                autoFocus
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full h-12 px-4 rounded-2xl bg-[#FAFBF7] border border-[#16290A]/15 text-sm focus:outline-none focus:border-[#6AC419]"
              />
            </div>

            {loginError && (
              <p className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 px-3.5 py-2.5 rounded-xl">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full h-12 rounded-full bg-[#78CF20] hover:bg-[#66BA15] text-[#132908] font-display font-bold text-sm shadow-lg shadow-[#6AC419]/25 transition-colors cursor-pointer disabled:opacity-60"
            >
              {loggingIn ? "Giriş Yapılıyor..." : "Panele Giriş Yap"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4B613E] hover:text-[#44820C]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Siteye Dön</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ─── ADMIN PANEL (PRODUCTS & QUICK PRICING ONLY) ───────────────────────────
  return (
    <div className="min-h-screen bg-[#FAFBF7] text-[#16290A] pb-20">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-xl border-b border-[#6AC419]/20 shadow-xs">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src={ASSETS.logo}
              alt="Kırşehir Organik Ürünler"
              className="h-12 w-auto object-contain"
            />
            <div className="hidden sm:block pl-4 border-l border-[#16290A]/12">
              <h1 className="font-display text-lg font-extrabold text-[#16290A] leading-tight">
                Ürün &amp; Fiyat Yönetimi
              </h1>
              <p className="text-xs font-semibold text-[#44820C] inline-flex items-center gap-1.5">
                <Cloud className="w-3.5 h-3.5 text-[#6AC419]" />
                <span>Google Cloud Senkron • {products.length} Ürün</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-[#78CF20] hover:bg-[#66BA15] text-[#132908] font-display font-bold text-sm shadow-md shadow-[#6AC419]/25 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Yeni Ürün Ekle</span>
            </button>

            <Link
              to="/"
              className="inline-flex items-center gap-1.5 h-11 px-4 rounded-full bg-[#EFFCE0] hover:bg-[#E0F7C4] text-[#44820C] text-xs font-bold transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Siteyi Gör</span>
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 h-11 px-4 rounded-full bg-[#F4FBE9] hover:bg-red-50 text-[#4B613E] hover:text-red-700 text-xs font-bold transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Çıkış</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-8">
        {/* Search & Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {CATEGORIES.map((cat) => {
              const active = activeCat === cat;
              const count =
                cat === "Tümü"
                  ? products.length
                  : products.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCat(cat)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? "bg-[#78CF20] text-[#132908] shadow-xs"
                      : "bg-white border border-[#16290A]/10 text-[#3B522E] hover:border-[#6AC419]"
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-[#4B613E] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Ürün ara..."
              className="h-11 w-full sm:w-64 pl-10 pr-4 rounded-full bg-white border border-[#16290A]/15 text-sm focus:outline-none focus:border-[#6AC419]"
            />
          </div>
        </div>

        {/* Fast Price Editing Product List */}
        <div className="space-y-4">
          {filteredProducts.map((product) => {
            const variants = getProductVariants(product);
            const dirty = isPriceDirty(product);
            const saving = savingId === product.id;

            return (
              <div
                key={product.id}
                className="rounded-3xl bg-white p-4 sm:p-5 border border-[#16290A]/10 shadow-xs hover:border-[#6AC419]/40 transition-all"
              >
                <div className="flex flex-col lg:flex-row lg:items-center gap-5">
                  {/* Product Thumbnail & Title */}
                  <div className="flex items-center gap-4 lg:w-[34%] shrink-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-18 h-20 rounded-2xl object-cover bg-[#F4FBE9] shrink-0 border border-[#16290A]/8"
                    />
                    <div className="min-w-0">
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#EFFCE0] text-[#44820C] text-[11px] font-bold">
                        {product.category}
                      </span>
                      <h2 className="mt-1 font-display text-base sm:text-lg font-extrabold text-[#16290A] leading-snug">
                        {product.name}
                      </h2>
                      <p className="text-xs text-[#4B613E] truncate">
                        {product.origin}
                      </p>
                    </div>
                  </div>

                  {/* Direct Inline Price Inputs for Every Variant */}
                  <div className="flex-1 flex flex-wrap items-center gap-3">
                    {variants.map((v, idx) => (
                      <div
                        key={`${product.id}-${idx}-${v.label}`}
                        className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-[#FAFBF7] border border-[#16290A]/12"
                      >
                        <span className="text-xs font-semibold text-[#3B522E]">
                          {v.label}
                        </span>
                        <div className="relative flex items-center">
                          <input
                            type="number"
                            min={1}
                            value={v.price}
                            onChange={(e) =>
                              updateDraftPrice(product, idx, e.target.value)
                            }
                            onKeyDown={(e) => {
                              if (e.key === "Enter" && dirty) {
                                void handleSaveQuickPrice(product);
                              }
                            }}
                            aria-label={`${product.name} ${v.label} fiyatı`}
                            className="w-22 h-9 pl-2.5 pr-6 rounded-xl bg-white border border-[#16290A]/18 text-sm font-bold text-[#16290A] tabular-nums focus:outline-none focus:border-[#6AC419]"
                          />
                          <span className="absolute right-2.5 text-xs font-bold text-[#4B613E]">
                            ₺
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Row Actions */}
                  <div className="flex items-center gap-2 shrink-0 justify-end">
                    {dirty && (
                      <button
                        type="button"
                        disabled={saving}
                        onClick={() => handleSaveQuickPrice(product)}
                        className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-[#78CF20] hover:bg-[#66BA15] text-[#132908] text-xs font-extrabold shadow-md cursor-pointer disabled:opacity-60"
                      >
                        {saving ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Save className="w-3.5 h-3.5" />
                        )}
                        <span>Fiyatı Kaydet</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => openEditModal(product)}
                      className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-[#FFF7E0] hover:bg-[#FEF0C3] text-[#9A5B04] text-xs font-bold transition-colors cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Düzenle</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(product)}
                      aria-label={`${product.name} ürününü sil`}
                      className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-red-50 hover:bg-red-100 text-red-600 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Add / Edit Product Dialog */}
      <dialog
        ref={dialogRef}
        onClose={() => setModalOpen(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setModalOpen(false);
        }}
        className="m-auto w-[min(94vw,720px)] max-h-[92svh] p-0 rounded-3xl bg-white text-[#16290A] shadow-2xl border border-[#6AC419]/25 overflow-y-auto"
      >
        <form onSubmit={handleFormSubmit} className="p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#16290A]/10">
            <h2 className="font-display text-2xl font-extrabold">
              {form.id ? "Ürünü Düzenle" : "Yeni Ürün Ekle"}
            </h2>
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Kapat"
              className="w-9 h-9 rounded-full bg-[#F4FBE9] hover:bg-[#EFFCE0] flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Photo Upload to GCS */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 rounded-2xl bg-[#F4FDE8] border border-[#6AC419]/25">
            <img
              src={form.image}
              alt="Önizleme"
              className="w-20 h-24 rounded-xl object-cover bg-white border border-[#16290A]/10 shrink-0"
            />
            <div className="flex-1 space-y-2 w-full">
              <div className="flex flex-wrap items-center gap-2">
                <label className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-[#78CF20] hover:bg-[#66BA15] text-[#132908] text-xs font-extrabold cursor-pointer transition-colors">
                  {uploadingImg ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <ImagePlus className="w-4 h-4" />
                  )}
                  <span>
                    {uploadingImg ? "Yükleniyor..." : "Fotoğraf Yükle (GCS)"}
                  </span>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    className="hidden"
                    disabled={uploadingImg}
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) void handleImageUpload(f);
                    }}
                  />
                </label>
                <span className="text-[11px] text-[#4B613E]">
                  JPG, PNG veya WebP (maks. 10 MB)
                </span>
              </div>
              <input
                type="url"
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                placeholder="veya görsel URL yapıştırın..."
                className="w-full h-9 px-3 rounded-xl bg-white border border-[#16290A]/15 text-xs focus:outline-none focus:border-[#6AC419]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold mb-1.5">Ürün Adı *</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Örn: Doğal Köy Eriştesi"
                className="w-full h-11 px-3.5 rounded-xl bg-[#FAFBF7] border border-[#16290A]/15 text-sm focus:outline-none focus:border-[#6AC419]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1.5">Kategori *</label>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value as EditableCategory })
                }
                className="w-full h-11 px-3.5 rounded-xl bg-[#FAFBF7] border border-[#16290A]/15 text-sm focus:outline-none focus:border-[#6AC419]"
              >
                {PRODUCT_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold mb-1.5">Kısa Alt Başlık</label>
            <input
              type="text"
              value={form.subtitle}
              onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
              placeholder="Örn: Taş değirmen unu ve köy yumurtasıyla el kesimi"
              className="w-full h-11 px-3.5 rounded-xl bg-[#FAFBF7] border border-[#16290A]/15 text-sm focus:outline-none focus:border-[#6AC419]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold mb-1.5">Köken / Köy</label>
              <input
                type="text"
                value={form.origin}
                onChange={(e) => setForm({ ...form, origin: e.target.value })}
                className="w-full h-10 px-3 rounded-xl bg-[#FAFBF7] border border-[#16290A]/15 text-xs focus:outline-none focus:border-[#6AC419]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1.5">Hasat / Taze Bilgi</label>
              <input
                type="text"
                value={form.harvestSeason}
                onChange={(e) => setForm({ ...form, harvestSeason: e.target.value })}
                className="w-full h-10 px-3 rounded-xl bg-[#FAFBF7] border border-[#16290A]/15 text-xs focus:outline-none focus:border-[#6AC419]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1.5">Rozet Etiketi</label>
              <input
                type="text"
                value={form.badge}
                onChange={(e) => setForm({ ...form, badge: e.target.value })}
                placeholder="Yeni Mahsul"
                className="w-full h-10 px-3 rounded-xl bg-[#FAFBF7] border border-[#16290A]/15 text-xs focus:outline-none focus:border-[#6AC419]"
              />
            </div>
          </div>

          {/* Dynamic Gramaj & Price Rows */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold">Gramaj &amp; Fiyat Seçenekleri *</label>
              <button
                type="button"
                onClick={() =>
                  setForm((prev) => ({
                    ...prev,
                    variants: [...prev.variants, { label: "", price: "" }],
                  }))
                }
                className="inline-flex items-center gap-1 text-xs font-bold text-[#44820C] hover:text-[#6AC419] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Seçenek Ekle</span>
              </button>
            </div>

            <div className="space-y-2">
              {form.variants.map((v, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="text"
                    required
                    value={v.label}
                    onChange={(e) => {
                      const next = [...form.variants];
                      next[idx] = { ...next[idx], label: e.target.value };
                      setForm({ ...form, variants: next });
                    }}
                    placeholder="Örn: 1 kg"
                    className="flex-1 h-10 px-3 rounded-xl bg-[#FAFBF7] border border-[#16290A]/15 text-sm focus:outline-none focus:border-[#6AC419]"
                  />
                  <div className="relative w-32">
                    <input
                      type="number"
                      required
                      min={1}
                      value={v.price}
                      onChange={(e) => {
                        const next = [...form.variants];
                        next[idx] = { ...next[idx], price: e.target.value };
                        setForm({ ...form, variants: next });
                      }}
                      placeholder="Fiyat"
                      className="w-full h-10 pl-3 pr-7 rounded-xl bg-[#FAFBF7] border border-[#16290A]/15 text-sm font-bold tabular-nums focus:outline-none focus:border-[#6AC419]"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[#4B613E]">
                      ₺
                    </span>
                  </div>
                  {form.variants.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          variants: prev.variants.filter((_, i) => i !== idx),
                        }))
                      }
                      aria-label="Satırı sil"
                      className="w-10 h-10 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 flex items-center justify-center cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold mb-1.5">Detay Açıklama</label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Ürünün hazırlanış ve doğal özellikleri..."
              className="w-full p-3.5 rounded-xl bg-[#FAFBF7] border border-[#16290A]/15 text-sm focus:outline-none focus:border-[#6AC419] resize-none"
            />
          </div>

          {formError && (
            <p className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 px-3.5 py-2.5 rounded-xl">
              {formError}
            </p>
          )}

          <div className="pt-3 border-t border-[#16290A]/10 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="h-11 px-5 rounded-full bg-[#F4FBE9] text-[#3B522E] text-sm font-bold cursor-pointer"
            >
              İptal
            </button>
            <button
              type="submit"
              disabled={submittingForm || uploadingImg}
              className="inline-flex items-center gap-2 h-11 px-7 rounded-full bg-[#78CF20] hover:bg-[#66BA15] text-[#132908] font-display font-bold text-sm shadow-md cursor-pointer disabled:opacity-60"
            >
              {submittingForm ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              <span>{form.id ? "Değişiklikleri Kaydet" : "Ürünü Yayınla"}</span>
            </button>
          </div>
        </form>
      </dialog>

      {/* Toast Feedback */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-[#1A3608] text-white shadow-2xl border border-[#9CE848]/40 text-sm font-semibold">
          <Check className="w-4 h-4 text-[#9CE848]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
