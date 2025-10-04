// app.js
import express from "express";           // Framework Express
import morgan from "morgan";             // Middleware log request
import mongoose from "mongoose";         // Kết nối MongoDB
import productRouter from "./routers/products.js"; // Router cho CRUD sản phẩm

const app = express();

// Middleware
app.use(morgan("dev"));   // Log request
app.use(express.json());  // Parse JSON body

// Kết nối MongoDB
mongoose
  .connect("mongodb://localhost:27017/my_database")
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ Could not connect to MongoDB:", err));

// Routes
app.get("/", (req, res) => {
  res.send("Hello 👋 Server is running!");
});
app.use("/api/products", productRouter); // Sử dụng router sản phẩm

// Lắng nghe server
app.listen(3000, () => {
  console.log("🚀 Server running at http://localhost:3000");
});
