import bcrypt from "bcryptjs";
import { User } from "../models/user.js";

export const register = async (req, res) => {
  try {
    const userExist = await User.findOne({ email: req.body.email }); // ✅ chữ hoa đúng
    if (userExist) {
      return res.status(400).json({
        message: `Đã tồn tại ${req.body.email}, vui lòng đổi email khác`,
      });
    }

    const hashPassword = await bcrypt.hash(req.body.password, 10);

    const user = await User.create({
      ...req.body,
      password: hashPassword,
    });

    user.password = undefined;

    return res.status(201).json({
      message: "Đăng ký thành công",
      data: user,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
