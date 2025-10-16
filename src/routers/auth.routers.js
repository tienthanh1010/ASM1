import express from "express";
import { register } from "../controllers/register.js";
import { getProfile, login } from "../controllers/login.js";
import { verifyToken } from "../middleware/verify.js";

const router = express.Router();

router.post("/register", register);
router.post("/login",login);
router.get("/profile", verifyToken ,getProfile);

export default router;
