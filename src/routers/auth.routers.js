import express from "express";
import { register } from "../controllers/register.js";
import { getMe, login } from "../controllers/login.js";
import { verifyToken } from "../middleware/verify.js";

const router = express.Router();

router.post("/register", register);
router.post("/login",login);
router.get("/me", verifyToken ,getMe);

export default router;
