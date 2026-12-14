import { Storage } from "@google-cloud/storage";
import fs from "fs";
import { PRODUCTS as DEFAULT_PRODUCTS, type Product } from "./src/data/products";

const BUCKET_NAME = process.env.GCS_BUCKET || "eycodex";
const PROJECT_FOLDER = "kirsehir-organik-urunler";
const PRODUCTS_PATH =
  process.env.GCS_PRODUCTS_PATH || `${PROJECT_FOLDER}/data/products.json`;
const PRODUCTS_BACKUP_PATH = PRODUCTS_PATH.replace(/\.json$/i, ".backup.json");
const LOCAL_KEY_FILE =
  process.env.GCP_KEY_FILE || "C:/Users/EyCodex/.gemini/config/gcp-key.json";

let storageClient: Storage | null = null;
let writeQueue: Promise<unknown> = Promise.resolve();
let productsCache: Product[] | null = null;

function getStorage(): Storage {
  if (storageClient) return storageClient;

  if (process.env.GCP_SERVICE_ACCOUNT_JSON) {
    const creds = JSON.parse(process.env.GCP_SERVICE_ACCOUNT_JSON);
    storageClient = new Storage({
      projectId: creds.project_id,
      credentials: {
        client_email: creds.client_email,
        private_key: creds.private_key,
      },
    });
    return storageClient;
  }

  if (process.env.GCP_CLIENT_EMAIL && process.env.GCP_PRIVATE_KEY) {
    storageClient = new Storage({
      projectId: process.env.GCP_PROJECT_ID || "white-cider-507013-e3",
      credentials: {
        client_email: process.env.GCP_CLIENT_EMAIL,
        private_key: process.env.GCP_PRIVATE_KEY.replace(/\\n/g, "\n"),
      },
    });
    return storageClient;
  }

  if (fs.existsSync(LOCAL_KEY_FILE)) {
    const creds = JSON.parse(fs.readFileSync(LOCAL_KEY_FILE, "utf-8"));
    storageClient = new Storage({
      projectId: creds.project_id,
      credentials: {
        client_email: creds.client_email,
        private_key: creds.private_key,
      },
    });
    return storageClient;
  }

  throw new Error(
    "GCS kimlik bilgileri bulunamadı. Dokploy ortam değişkenlerine GCP_SERVICE_ACCOUNT_JSON ekleyiniz."
  );
}

function enqueueWrite<T>(fn: () => Promise<T>): Promise<T> {
  const next = writeQueue.then(fn, fn);
  writeQueue = next.catch(() => {});
  return next;
}

async function withRetry<T>(fn: () => Promise<T>, retries = 3, delayMs = 300): Promise<T> {
  let lastErr: unknown;
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      if (attempt < retries) {
        await new Promise((r) => setTimeout(r, delayMs * attempt));
      }
    }
  }
  throw lastErr;
}

async function saveProductsToGCS(products: Product[]): Promise<void> {
  const serialized = JSON.stringify(products, null, 2);
  await withRetry(async () => {
    const storage = getStorage();
    const bucket = storage.bucket(BUCKET_NAME);

    await bucket.file(PRODUCTS_PATH).save(serialized, {
      resumable: false,
      contentType: "application/json; charset=utf-8",
      metadata: { cacheControl: "no-store, private" },
    });

    await bucket.file(PRODUCTS_BACKUP_PATH).save(serialized, {
      resumable: false,
      contentType: "application/json; charset=utf-8",
      metadata: { cacheControl: "no-store, private" },
    });
  });
  productsCache = products;
}

export async function readProductsFromGCS(): Promise<Product[]> {
  try {
    const list = await withRetry(async () => {
      const storage = getStorage();
      const bucket = storage.bucket(BUCKET_NAME);
      const primary = bucket.file(PRODUCTS_PATH);
      const [exists] = await primary.exists();

      if (exists) {
        try {
          const [buf] = await primary.download();
          const parsed = JSON.parse(buf.toString("utf-8"));
          if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed as Product[];
          }
        } catch (err) {
          console.error("[GCS] Primary products.json parse error, checking backup:", err);
        }
      }

      const backup = bucket.file(PRODUCTS_BACKUP_PATH);
      const [bExists] = await backup.exists();
      if (bExists) {
        const [bBuf] = await backup.download();
        const bParsed = JSON.parse(bBuf.toString("utf-8"));
        if (Array.isArray(bParsed) && bParsed.length > 0) {
          return bParsed as Product[];
        }
      }

      // First run: seed default catalog to GCS automatically
      await saveProductsToGCS(DEFAULT_PRODUCTS);
      return DEFAULT_PRODUCTS;
    });

    productsCache = list;
    return list;
  } catch (err) {
    console.error("[GCS] readProductsFromGCS fallback:", err);
    return productsCache || DEFAULT_PRODUCTS;
  }
}

export async function createProductInGCS(product: Product): Promise<Product> {
  return enqueueWrite(async () => {
    const current = await readProductsFromGCS();
    const next = [product, ...current];
    await saveProductsToGCS(next);
    return product;
  });
}

export async function updateProductInGCS(
  id: string,
  patch: Partial<Product>
): Promise<Product | null> {
  return enqueueWrite(async () => {
    const current = await readProductsFromGCS();
    const idx = current.findIndex((p) => p.id === id);
    if (idx === -1) return null;

    const updated: Product = {
      ...current[idx],
      ...patch,
      id: current[idx].id,
    };
    const next = [...current];
    next[idx] = updated;
    await saveProductsToGCS(next);
    return updated;
  });
}

export async function deleteProductInGCS(id: string): Promise<boolean> {
  return enqueueWrite(async () => {
    const current = await readProductsFromGCS();
    const filtered = current.filter((p) => p.id !== id);
    if (filtered.length === current.length) return false;
    await saveProductsToGCS(filtered);
    return true;
  });
}

export async function uploadProductImageToGCS(
  buffer: Buffer,
  originalName: string,
  contentType: string
): Promise<string> {
  const safeExt = originalName.toLowerCase().match(/\.(jpg|jpeg|png|webp)$/)?.[0] || ".jpg";
  const slugBase = originalName
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40) || "urun";
  const remotePath = `${PROJECT_FOLDER}/images/uploads/${Date.now()}-${slugBase}${safeExt}`;

  await withRetry(async () => {
    const storage = getStorage();
    const bucket = storage.bucket(BUCKET_NAME);
    await bucket.file(remotePath).save(buffer, {
      resumable: false,
      contentType: contentType || "image/jpeg",
      metadata: {
        cacheControl: "public, max-age=31536000, immutable",
      },
    });
  });

  return `https://storage.googleapis.com/${BUCKET_NAME}/${remotePath}`;
}

export function getGcsStatus() {
  return {
    bucket: BUCKET_NAME,
    productsPath: PRODUCTS_PATH,
  };
}
