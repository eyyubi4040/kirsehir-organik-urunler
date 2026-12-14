import path from "path";
import fs from "fs";

const PORT = Number(process.env.PORT || 3000);
const DIST_DIR = path.resolve(import.meta.dir, "dist");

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
  ".xml": "application/xml; charset=utf-8",
};

const SECURITY_HEADERS: Record<string, string> = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
};

const server = Bun.serve({
  port: PORT,
  async fetch(req) {
    const url = new URL(req.url);
    const pathname = decodeURIComponent(url.pathname);

    // Healthcheck for Dokploy
    if (pathname === "/api/health") {
      return Response.json(
        {
          status: "ok",
          runtime: `Bun ${Bun.version}`,
          brand: "Kırşehir Organik Ürünler",
          timestamp: new Date().toISOString(),
        },
        { headers: SECURITY_HEADERS }
      );
    }

    // Stateless inquiry / order intake endpoint
    if (pathname === "/api/inquiries" && req.method === "POST") {
      try {
        const body = await req.json();
        const name = String(body?.name || "").trim();
        const phone = String(body?.phone || "").trim();
        const message = String(body?.message || "").trim();

        if (!name || !phone) {
          return Response.json(
            { ok: false, error: "Lütfen adınız ve telefon numaranızı eksiksiz girin." },
            { status: 400, headers: SECURITY_HEADERS }
          );
        }

        const referenceCode = `KO-${Date.now().toString(36).toUpperCase()}`;
        return Response.json(
          {
            ok: true,
            referenceCode,
            message: "Talebiniz alındı. Ekibimiz en kısa sürede sizinle iletişime geçecektir.",
            received: { name, phone, messageLength: message.length },
          },
          { status: 200, headers: SECURITY_HEADERS }
        );
      } catch {
        return Response.json(
          { ok: false, error: "Geçersiz istek formatı." },
          { status: 400, headers: SECURITY_HEADERS }
        );
      }
    }

    if (pathname === "/api/orders" && req.method === "POST") {
      try {
        const body = await req.json();
        const items = Array.isArray(body?.items) ? body.items : [];
        if (items.length === 0) {
          return Response.json(
            { ok: false, error: "Sepetiniz boş görünüyor." },
            { status: 400, headers: SECURITY_HEADERS }
          );
        }
        const orderNo = `KRS-${Math.floor(100000 + Math.random() * 900000)}`;
        return Response.json(
          {
            ok: true,
            orderNo,
            message: "Sipariş talebiniz oluşturuldu.",
          },
          { status: 200, headers: SECURITY_HEADERS }
        );
      } catch {
        return Response.json(
          { ok: false, error: "Sipariş işlenemedi." },
          { status: 400, headers: SECURITY_HEADERS }
        );
      }
    }

    // Serve static files from dist/
    const safePath = path.normalize(pathname).replace(/^(\.\.[/\\])+/, "");
    let filePath = path.join(DIST_DIR, safePath === "/" ? "index.html" : safePath);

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

    // Clean URLs SPA fallback (no .html extensions, no hash routes)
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

console.log(`🌿 Kırşehir Organik Ürünler (Bun ${Bun.version}) running on http://localhost:${server.port}`);
