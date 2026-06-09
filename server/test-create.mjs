import * as store from "./storage/productStore.js";

try {
  const p = await store.createProduct({
    title: "Test Item API",
    category: "Dresses",
    collection: "Women's Fashion",
    price: 999,
    description: "Test desc",
    images: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"],
    stock: 10,
    rating: 0,
    reviewCount: 0,
  });
  console.log("OK", p._id);
} catch (e) {
  console.error("FAIL", e.message);
  process.exit(1);
}
