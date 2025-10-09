import { Router } from "express";
import { getAllProduct, getProductById, createProduct,  updateProduct,  deleteProduct,} from "../controllers/products.js";
import { validateRequest } from "../middleware/validateRequest.js";
import {createProductSchema, updateProductSchema,} from "../validation/product.validation.js";

const router = Router();

router.get("/", getAllProduct);
router.get("/:id", getProductById);
router.post("/", validateRequest(createProductSchema), createProduct);
router.put("/:id", validateRequest(updateProductSchema), updateProduct);
router.delete("/:id", deleteProduct);

export default router;
