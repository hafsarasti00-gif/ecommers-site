import express from "express";
import * as pc from "../controllers/productscontroller.js";
import { upload } from "../middleware/upload.js";

const router = express.Router();

const uploadImage = (req, res, next) => {
  upload.single("image")(req, res, (err) => {
    if (err) return next(err);
    next();
  });
};

router.route("/").get(pc.getproducts).post(uploadImage, pc.addproduct);

router
  .route("/:id")
  .get(pc.getProducts)
  .put(uploadImage, pc.editProduct)
  .delete(pc.deleteProduct);

export default router;
