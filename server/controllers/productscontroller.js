import * as store from "../storage/productStore.js";

const getproducts = async (req, res) => {
  try {
    const productsData = await store.listProducts();
    const total = productsData.length;

    if (total === 0) {
      return res.json({ total: 0, products: [], display: "no products" });
    }

    res.json({ total, products: productsData });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getProducts = async (req, res) => {
  try {
    const product = await store.getProductById(req.params.id);
    if (!product) return res.status(404).json({ message: "Not found" });
    res.json({ product });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const addproduct = async (req, res) => {
  try {
    const {
      title,
      subTitle,
      brand,
      category,
      collection,
      price,
      description,
      badge,
      rating,
      reviewCount,
      stock,
      imageUrl,
    } = req.body;

    if (!title || !category || !price || !description) {
      return res.status(400).json({ error: "Title, category, price, and description are required." });
    }

    const images = [];
    if (imageUrl && String(imageUrl).trim()) {
      images.push(String(imageUrl).trim());
    } else if (req.file) {
      images.push(`/uploads/${req.file.filename}`);
    }

    const priceNum = Number(price);
    if (Number.isNaN(priceNum) || priceNum < 0) {
      return res.status(400).json({ error: "Price must be a valid number." });
    }

    const newProduct = await store.createProduct({
      title: String(title).trim(),
      subTitle: subTitle || title,
      brand: brand || "Shopique",
      category: String(category).trim(),
      collection: collection ? String(collection).trim() : "",
      badge: badge ? String(badge).trim() : "",
      price: priceNum,
      description: String(description).trim(),
      images,
      stock: stock !== undefined ? Number(stock) : 10,
      rating: rating !== undefined && rating !== "" ? Number(rating) : 0,
      reviewCount: 0,
    });

    res.status(201).json({
      message: "Product created successfully",
      product: JSON.parse(JSON.stringify(newProduct)),
    });
  } catch (err) {
    console.error("addproduct error:", err);
    res.status(500).json({ error: err.message || "Could not save product." });
  }
};

const editProduct = async (req, res) => {
  try {
    const { title, subTitle, brand, category, collection, badge, price, description, imageUrl } = req.body;
    const update = {};

    if (title) update.title = title;
    if (subTitle !== undefined) update.subTitle = subTitle;
    if (brand) update.brand = brand;
    if (category) update.category = category;
    if (collection !== undefined) update.collection = collection;
    if (badge !== undefined) update.badge = badge;
    if (price !== undefined) update.price = Number(price);
    if (description) update.description = description;

    if (imageUrl !== undefined && imageUrl.trim()) {
      update.images = [imageUrl.trim()];
    } else if (req.file) {
      const product = await store.getProductById(req.params.id);
      const existing = product?.images || [];
      update.images = [`/uploads/${req.file.filename}`, ...existing.slice(0, 2)];
    }

    const updated = await store.updateProductById(req.params.id, update);
    if (!updated) return res.status(404).json({ message: "Not found" });

    res.json({ message: "Product updated successfully", product: updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const deleted = await store.deleteProductById(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export { getproducts, getProducts, addproduct, editProduct, deleteProduct };
