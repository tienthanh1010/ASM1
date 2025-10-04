import { Router } from "express";
import { getAllProduct, getProductById, addProduct, updateProduct, deleteProduct } from "../controllers/products.js";

const productRouter = Router();

// Routes
productRouter.get("/", getAllProduct);
productRouter.get("/:id",getProductById);
productRouter.post("/", addProduct);
productRouter.put("/:id", updateProduct);
productRouter.delete("/:id", deleteProduct);

export default productRouter;
