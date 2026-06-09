import Product from "../models/products.modles.js";
import { catalogProducts } from "./catalogProducts.js";

export const seedData = catalogProducts;

export async function seedProductsIfEmpty() {
  const count = await Product.countDocuments();
  if (count > 0) return;
  await Product.insertMany(seedData);
  console.log("Sample products seeded into MongoDB.");
}
