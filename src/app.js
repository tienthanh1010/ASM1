import express from "express";
import morgan from "morgan";
import mongoose from "mongoose";

import productRouter from "./routers/products.js";
import authRouter from "./routers/auth.routers.js"; // ✅ router auth

const app = express();

app.use(morgan("dev"));
app.use(express.json());

mongoose
  .connect("mongodb://localhost:27017/my_database")
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ Could not connect to MongoDB:", err));

app.get("/", (req, res) => res.send("Server đang chạy 👋"));

app.use("/api/products", productRouter);
app.use("/auth", authRouter); // ✅ Gắn router cho auth

app.listen(3000, () => console.log("🚀 Server running at http://localhost:3000"));
