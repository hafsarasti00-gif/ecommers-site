import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { randomBytes } from "crypto";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.join(__dirname, "../data/products.json");

const newId = () => randomBytes(12).toString("hex");

const toMongoShape = (doc) => ({
  ...doc,
  _id: doc._id || doc.id,
  createdAt: doc.createdAt || new Date().toISOString(),
  updatedAt: doc.updatedAt || new Date().toISOString(),
});

const readFileProducts = async () => {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    if (err.code === "ENOENT") return [];
    console.error("products.json read error:", err.message);
    return [];
  }
};

const writeFileProducts = async (products) => {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  const tmp = `${DATA_FILE}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(products, null, 2), "utf-8");
  await fs.rename(tmp, DATA_FILE);
};

export const listProducts = async () => {
  const products = await readFileProducts();
  return products
    .map(toMongoShape)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
};

export const getProductById = async (id) => {
  const products = await readFileProducts();
  const found = products.find((p) => String(p._id || p.id) === String(id));
  return found ? toMongoShape(found) : null;
};

export const createProduct = async (data) => {
  const products = await readFileProducts();
  const now = new Date().toISOString();
  const product = {
    _id: newId(),
    ...data,
    createdAt: now,
    updatedAt: now,
  };
  products.push(product);
  await writeFileProducts(products);
  return toMongoShape(product);
};

export const updateProductById = async (id, update) => {
  const products = await readFileProducts();
  const index = products.findIndex((p) => String(p._id || p.id) === String(id));
  if (index === -1) return null;

  products[index] = {
    ...products[index],
    ...update,
    updatedAt: new Date().toISOString(),
  };
  await writeFileProducts(products);
  return toMongoShape(products[index]);
};

export const deleteProductById = async (id) => {
  const products = await readFileProducts();
  const index = products.findIndex((p) => String(p._id || p.id) === String(id));
  if (index === -1) return null;

  const [removed] = products.splice(index, 1);
  await writeFileProducts(products);
  return toMongoShape(removed);
};

export const seedFileStoreIfEmpty = async (seedData) => {
  const products = await readFileProducts();
  if (products.length > 0) return;
  const now = new Date().toISOString();
  const seeded = seedData.map((item) => ({
    _id: newId(),
    ...item,
    createdAt: now,
    updatedAt: now,
  }));
  await writeFileProducts(seeded);
  console.log("Sample products saved to local file store.");
};
