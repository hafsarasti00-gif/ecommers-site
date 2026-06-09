import express from "express";
import mongoose from "mongoose";
import multer from "multer";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import products from "./routes/productsroutes.js";
import { seedProductsIfEmpty } from "./seed/seedProducts.js";
import { ensureCatalogProducts } from "./seed/ensureCatalog.js";
import { seedFileStoreIfEmpty } from "./storage/productStore.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

dotenv.config({ path: path.join(__dirname, "config.env") });

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

const DB = process.env.MONGO_URI;

app.get("/api/v1/", (req, res) => {
  res.json("api is running");
});

app.use("/api/v1/products", products);

app.use((err, _req, res, next) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({ error: err.message });
  }
  if (err?.message === "Only image files are allowed") {
    return res.status(400).json({ error: err.message });
  }
  next(err);
});

app.use((err, _req, res, _next) => {
  res.status(500).json({ error: err.message || "Server error" });
});

const port = process.env.PORT || 4321;

const startServer = async () => {
  await ensureCatalogProducts();

  app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}/api/v1`);
    console.log("Products API ready (local file storage until MongoDB connects).");
  });

  if (!DB) {
    console.warn("MONGO_URI missing in config.env — using file storage only.");
    return;
  }

  mongoose
    .connect(DB, { serverSelectionTimeoutMS: 5000 })
    .then(async () => {
      console.log("MongoDB Atlas Connected Successfully!");
      await seedProductsIfEmpty();
    })
    .catch((err) => {
      console.warn("MongoDB unavailable:", err.message);
      console.warn("Products stay in server/data/products.json.");
    });
};

startServer();
