import { Schema, model } from "mongoose";

const productSchema = new Schema(
  {
    title: { type: String, required: true },
    subTitle: { type: String, default: "" },
    brand: { type: String, default: "Shopique" },
    category: { type: String, required: true },
    collection: { type: String, default: "" },
    badge: { type: String, default: "" },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    images: [{ type: String }],
    stock: { type: Number, default: 10 },
    reviewCount: { type: Number, default: 0 },
    reviews: [],
    wishlist: [],
    sku: { type: String, default: "E-S-C-" },
    rating: { type: Number, default: 4.5 },
    onSale: { type: Boolean, default: false },
    discount: { type: Number, default: 0 },
    warranty_information: { type: String, default: "1 year warranty" },
    dimenstions: {
      weight: { type: Number, default: 0 },
      height: { type: Number, default: 0 },
      width: { type: Number, default: 0 },
    },
  },
  { timestamps: true }
);

const Product = model("product", productSchema);
export default Product;
