import { catalogProducts } from "./catalogProducts.js";
import { extendedCatalog } from "./extendedCatalog.js";
import * as store from "../storage/productStore.js";

const allCatalogProducts = [...catalogProducts, ...extendedCatalog];

/**
 * Safe seed: only insert products whose title does not already exist.
 * Never deletes or overwrites existing products.
 */
export async function ensureCatalogProducts() {
  const existing = await store.listProducts();
  const titles = new Set(existing.map((p) => (p.title || "").trim()));

  let added = 0;
  let skipped = 0;

  for (const item of allCatalogProducts) {
    const title = (item.title || "").trim();
    if (!title) continue;

    if (titles.has(title)) {
      skipped++;
      continue;
    }

    await store.createProduct({
      ...item,
      stock: item.stock ?? 15,
    });
    titles.add(title);
    added++;
  }

  if (added > 0) {
    console.log(`Catalog safe seed: added ${added} new products (${skipped} already existed).`);
  }
}
