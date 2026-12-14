import path from "path";
import fs from "fs";
import crypto from "crypto";
import {
  createProductInGCS,
  deleteProductInGCS,
  getGcsStatus,
  readProductsFromGCS,
  updateProductInGCS,
  uploadProductImageToGCS,
} from "./gcsStore";
import type { Product, ProductVariant } from "./src/data/products";

const PORT = Number(process.env.PORT || 3000);
const DIST_DIR = path.resolve(import.meta.dir, "dist");
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "Kirsehir2026!";
const SESSION_SECRET =
  process.env.SESSION_SECRET ||
  crypto.createHash("sha256").update(`krs-organik-${ADMIN_PASSWORD}`).digest("hex");
const SESSION_COOKIE = "krs_admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

const MIME_TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
};

const SECURITY_HEADERS: Record<string, string> = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
};

function jsonResponse(
  data: unknown,
  status = 200,
  extraHeaders: Record<string, string> = {}
) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...SECURITY_HEADERS,
      ...extraHeaders,
    },
  });
}

function signSession(exp: number): string {
  const payload = String(exp);
  const sig = crypto.createHmac("sha256", SESSION_SECRET).update(payload).digest("hex");
  return `${payload}.${sig}`;
}

function verifySessionCookie(req: Request): boolean {
  const cookieHeader = req.headers.get("cookie") || "";
  const match = cookieHeader
    .split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${SESSION_COOKIE}=`));
  if (!match) return false;

  const token = decodeURIComponent(match.slice(SESSION_COOKIE.length + 1));
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;

  const exp = Number(payload);
  if (!Number.isFinite(exp) || Date.now() > exp) return false;

  const expected = crypto.createHmac("sha256", SESSION_SECRET).update(payload).digest("hex");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function safePasswordEqual(input: string, secret: string): boolean {
  const a = crypto.createHash("sha256").update(input).digest();
  const b = crypto.createHash("sha256").update(secret).digest();
  return crypto.timingSafeEqual(a, b);
}

function buildCookieHeader(value: string, maxAgeSeconds: number, req: Request): string {
  const isHttps =
    req.headers.get("x-forwarded-proto") === "https" ||
    new URL(req.url).protocol === "https:";
  return [
    `${SESSION_COOKIE}=${encodeURIComponent(value)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    `Max-Age=${maxAgeSeconds}`,
    isHttps ? "Secure" : "",
  ]
    .filter(Boolean)
    .join("; ");
}

function slugifyTr(text: string): string {
  return text
    .toLowerCase()
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function sanitizeVariants(raw: unknown): ProductVariant[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((v: any) => ({
      label: String(v?.label || "").trim(),
      price: Math.max(0, Math.round(Number(v?.price || 0))),
    }))
    .filter((v) => v.label.length > 0 && Number.isFinite(v.price) && v.price > 0);
}

const server = Bun.serve({
  hostname: "0.0.0.0",
  port: PORT,
  async fetch(req) {
    const url = new URL(req.url);
    const pathname = decodeURIComponent(url.pathname);

    // Healthcheck for Dokploy
    if (pathname === "/api/health") {
      return jsonResponse({
        status: "ok",
        runtime: `Bun ${Bun.version}`,
        brand: "Kırşehir Organik Ürünler",
        gcs: getGcsStatus(),
        timestamp: new Date().toISOString(),
      });
    }

    // ─── PUBLIC PRODUCTS CATALOG (LIVE FROM GCS) ────────────────────────────
    if (pathname === "/api/products" && req.method === "GET") {
      try {
        const products = await readProductsFromGCS();
        return jsonResponse({ ok: true, products });
      } catch (err: any) {
        console.error("GET /api/products error:", err?.message || err);
        return jsonResponse({ ok: false, error: "Ürünler yüklenemedi." }, 500);
      }
    }

    // Contact inquiry intake
    if (pathname === "/api/inquiries" && req.method === "POST") {
      try {
        const body = await req.json();
        const name = String(body?.name || "").trim();
        const phone = String(body?.phone || "").trim();
        const message = String(body?.message || "").trim();

        if (!name || !phone) {
          return jsonResponse(
            { ok: false, error: "Lütfen adınız ve telefon numaranızı eksiksiz girin." },
            400
          );
        }

        const referenceCode = `KO-${Date.now().toString(36).toUpperCase()}`;
        return jsonResponse({
          ok: true,
          referenceCode,
          message: "Talebiniz alındı. Ekibimiz en kısa sürede sizinle iletişime geçecektir.",
          received: { name, phone, messageLength: message.length },
        });
      } catch {
        return jsonResponse({ ok: false, error: "Geçersiz istek formatı." }, 400);
      }
    }

    // ─── ADMIN AUTHENTICATION ───────────────────────────────────────────────
    if (pathname === "/api/admin/login" && req.method === "POST") {
      try {
        const body = await req.json();
        const password = typeof body?.password === "string" ? body.password : "";
        if (!password || !safePasswordEqual(password, ADMIN_PASSWORD)) {
          return jsonResponse({ ok: false, error: "Yönetici şifresi hatalı." }, 401);
        }
        const token = signSession(Date.now() + SESSION_TTL_MS);
        return jsonResponse(
          { ok: true },
          200,
          { "Set-Cookie": buildCookieHeader(token, Math.floor(SESSION_TTL_MS / 1000), req) }
        );
      } catch {
        return jsonResponse({ ok: false, error: "Geçersiz giriş isteği." }, 400);
      }
    }

    if (pathname === "/api/admin/logout" && req.method === "POST") {
      return jsonResponse({ ok: true }, 200, {
        "Set-Cookie": buildCookieHeader("", 0, req),
      });
    }

    if (pathname === "/api/admin/me" && req.method === "GET") {
      return jsonResponse({
        authenticated: verifySessionCookie(req),
        gcs: getGcsStatus(),
      });
    }

    // ─── ADMIN IMAGE UPLOAD TO GCS ──────────────────────────────────────────
    if (pathname === "/api/admin/upload" && req.method === "POST") {
      if (!verifySessionCookie(req)) {
        return jsonResponse({ ok: false, error: "Yetkisiz erişim." }, 401);
      }
      try {
        const formData = await req.formData();
        const file = formData.get("file");
        if (!(file instanceof File)) {
          return jsonResponse({ ok: false, error: "Lütfen bir görsel dosyası seçin." }, 400);
        }
        if (file.size > 10 * 1024 * 1024) {
          return jsonResponse({ ok: false, error: "Görsel en fazla 10 MB olabilir." }, 400);
        }
        const arrayBuf = await file.arrayBuffer();
        const urlUploaded = await uploadProductImageToGCS(
          Buffer.from(arrayBuf),
          file.name,
          file.type || "image/jpeg"
        );
        return jsonResponse({ ok: true, url: urlUploaded }, 201);
      } catch (err: any) {
        console.error("POST /api/admin/upload error:", err?.message || err);
        return jsonResponse({ ok: false, error: "Görsel Google Cloud'a yüklenemedi." }, 500);
      }
    }

    // ─── ADMIN PRODUCT CREATE ───────────────────────────────────────────────
    if (pathname === "/api/admin/products" && req.method === "POST") {
      if (!verifySessionCookie(req)) {
        return jsonResponse({ ok: false, error: "Yetkisiz erişim." }, 401);
      }
      try {
        const body = await req.json();
        const name = String(body?.name || "").trim();
        const category = String(body?.category || "Baklagil & Tahıl").trim() as Product["category"];
        const variants = sanitizeVariants(body?.variants);

        if (!name) {
          return jsonResponse({ ok: false, error: "Ürün adı zorunludur." }, 400);
        }
        if (variants.length === 0) {
          return jsonResponse(
            { ok: false, error: "En az bir gramaj ve geçerli fiyat eklemelisiniz." },
            400
          );
        }

        const slug = slugifyTr(name) || `urun-${Date.now()}`;
        const existing = await readProductsFromGCS();
        const nextNum = String(existing.length + 1).padStart(2, "0");

        const product: Product = {
          id: `${slug}-${Date.now().toString(36)}`,
          slug,
          code: `KRS-${nextNum}`,
          name,
          subtitle:
            String(body?.subtitle || "").trim() ||
            "Kırşehir Merkez mağazamızda taze ve katkısız köy ürünü",
          category,
          origin: String(body?.origin || "Kırşehir Merkez").trim(),
          harvestSeason: String(body?.harvestSeason || "2026 Yeni Mahsul").trim(),
          badge: String(body?.badge || "Yeni Ürün").trim() || undefined,
          description:
            String(body?.description || "").trim() ||
            "Kırşehir Organik Ürünler ve Kaya Un Değirmeni güvencesiyle katkısız olarak mağazamızda sunulmaktadır.",
          tastingNotes: Array.isArray(body?.tastingNotes) && body.tastingNotes.length > 0
            ? body.tastingNotes.map((s: any) => String(s).trim()).filter(Boolean)
            : ["Doğal & Katkısız", "Taze Mahsul", "Mağazada Tartım"],
          certifications: Array.isArray(body?.certifications) && body.certifications.length > 0
            ? body.certifications.map((s: any) => String(s).trim()).filter(Boolean)
            : ["%100 Doğal", "Katkısız", "Yeni Mahsul"],
          image:
            String(body?.image || "").trim() ||
            "https://storage.googleapis.com/eycodex/kirsehir-organik-urunler/images/prod-bulgur.webp",
          featured: true,
          variants,
        };

        await createProductInGCS(product);
        return jsonResponse({ ok: true, product }, 201);
      } catch (err: any) {
        console.error("POST /api/admin/products error:", err?.message || err);
        return jsonResponse({ ok: false, error: "Ürün eklenirken hata oluştu." }, 500);
      }
    }

    // ─── ADMIN PRODUCT UPDATE / DELETE ──────────────────────────────────────
    if (
      pathname.startsWith("/api/admin/products/") &&
      (req.method === "PATCH" || req.method === "DELETE")
    ) {
      if (!verifySessionCookie(req)) {
        return jsonResponse({ ok: false, error: "Yetkisiz erişim." }, 401);
      }
      const id = decodeURIComponent(pathname.slice("/api/admin/products/".length));
      if (!id) return jsonResponse({ ok: false, error: "Geçersiz ürün ID." }, 400);

      if (req.method === "PATCH") {
        try {
          const body = await req.json();
          const patch: Partial<Product> = {};

          if (body.name !== undefined) patch.name = String(body.name).trim();
          if (body.subtitle !== undefined) patch.subtitle = String(body.subtitle).trim();
          if (body.category !== undefined) patch.category = body.category;
          if (body.origin !== undefined) patch.origin = String(body.origin).trim();
          if (body.harvestSeason !== undefined)
            patch.harvestSeason = String(body.harvestSeason).trim();
          if (body.badge !== undefined) patch.badge = String(body.badge).trim() || undefined;
          if (body.description !== undefined)
            patch.description = String(body.description).trim();
          if (body.image !== undefined && String(body.image).trim())
            patch.image = String(body.image).trim();
          if (body.variants !== undefined) {
            const variants = sanitizeVariants(body.variants);
            if (variants.length === 0) {
              return jsonResponse(
                { ok: false, error: "En az bir geçerli fiyat girmelisiniz." },
                400
              );
            }
            patch.variants = variants;
          }

          const updated = await updateProductInGCS(id, patch);
          if (!updated) return jsonResponse({ ok: false, error: "Ürün bulunamadı." }, 404);
          return jsonResponse({ ok: true, product: updated });
        } catch (err: any) {
          console.error("PATCH /api/admin/products error:", err?.message || err);
          return jsonResponse({ ok: false, error: "Ürün güncellenemedi." }, 500);
        }
      }

      if (req.method === "DELETE") {
        try {
          const ok = await deleteProductInGCS(id);
          if (!ok) return jsonResponse({ ok: false, error: "Ürün bulunamadı." }, 404);
          return jsonResponse({ ok: true });
        } catch (err: any) {
          console.error("DELETE /api/admin/products error:", err?.message || err);
          return jsonResponse({ ok: false, error: "Ürün silinemedi." }, 500);
        }
      }
    }

    // ─── STATIC FRONTEND & CLEAN URL SPA FALLBACK ───────────────────────────
    const safePath = path.normalize(pathname).replace(/^(\.\.[/\\])+/, "");
    const filePath = path.join(DIST_DIR, safePath === "/" ? "index.html" : safePath);

    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      const ext = path.extname(filePath).toLowerCase();
      const isImmutable = pathname.startsWith("/assets/");
      return new Response(Bun.file(filePath), {
        headers: {
          ...SECURITY_HEADERS,
          "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
          "Cache-Control": isImmutable
            ? "public, max-age=31536000, immutable"
            : "public, max-age=3600",
        },
      });
    }

    const indexHtml = path.join(DIST_DIR, "index.html");
    if (fs.existsSync(indexHtml)) {
      return new Response(Bun.file(indexHtml), {
        headers: {
          ...SECURITY_HEADERS,
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "no-cache",
        },
      });
    }

    return new Response("Build output not found. Run `bun run build` first.", {
      status: 503,
      headers: SECURITY_HEADERS,
    });
  },
});

console.log(
  `🌿 Kırşehir Organik Ürünler (Bun ${Bun.version}) running on http://0.0.0.0:${server.port}`
);
