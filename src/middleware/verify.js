import jwt from "jsonwebtoken";
import { User } from "../models/user.js";

export const verifyToken = async (req, res, next) => {
  try {
    // Lấy token từ header Authorization
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Không có token hoặc token không hợp lệ" });
    }

    const token = authHeader.split(" ")[1];

    // Giải mã token
    const decoded = jwt.verify(token, "yourSecretKey"); // dùng cùng key với lúc tạo token

    // Tìm user trong database dựa theo ID trong token
    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "Không tìm thấy người dùng" });
    }

    // Gán user vào request để các route sau có thể dùng
    req.user = user;

    next(); // cho phép đi tiếp tới controller
  } catch (error) {
    return res.status(401).json({
      message: "Token không hợp lệ hoặc đã hết hạn",
      error: error.message,
    });
  }
};
