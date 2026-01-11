import express from "express";
import productsController from "../controllers/products.controller.js";

const router = express.Router();

router.get("/", productsController.getProduct);
router.get("/:id", productsController.getProducts);
router.post("/", productsController.createProduct);
router.put("/:id", productsController.updateProduct);
router.delete("/:id", productsController.deleteProduct);

export default router;
