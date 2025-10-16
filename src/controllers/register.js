import bcrypt from "bcryptjs";

import { User } from "../models/user.js";

export const register = async (req, res) => {
  try {
    const { name, email, password, phone, addresses } = req.body;


    const userExist = await User.findOne({ email });
    if (userExist) {
      return res.status(400).json({
        message: `Đã tồn tại ${email}, vui lòng đổi email khác`,
      });
    }
    const hashPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashPassword,
      phone,
      addresses,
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
