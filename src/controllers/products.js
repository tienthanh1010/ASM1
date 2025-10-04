import Product from "../models/products.js";

// Lấy tất cả sản phẩm
export const getAllProduct = async (req, res) => {
  try {
    const products = await Product.find();

    return res.status(200).json({
      message: "Lấy danh sách thành công",
      data: products,
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// Lấy sản phẩm theo id tự tăng
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findOne({ id: req.params.id }).select("-__v");

    if (!product) {
      return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
    }

    res.json({
      message: "Lấy sản phẩm thành công",
      data: product,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Thêm sản phẩm
export const addProduct = async (req, res) => {
  try {
    const newProduct = await Product.create(req.body);

    return res.status(201).json({
      message: "Thêm thành công",
      data: newProduct,
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// Cập nhật sản phẩm theo id tự tăng
export const updateProduct = async (req, res) => {
    try {
      // tìm sản phẩm theo id tự tăng, KHÔNG phải _id
      const product = await Product.findOne({ id: req.params.id });
  
      if (!product) {
        return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
      }
  
      // bỏ _id nếu người dùng gửi lên
      const { _id, ...updateData } = req.body;
  
      // gán dữ liệu mới và lưu lại
      Object.assign(product, updateData);
      const updatedProduct = await product.save();
  
      return res.status(200).json({
        message: "Cập nhật thành công",
        data: updatedProduct,
      });
    } catch (error) {
      return res.status(400).json({ message: error.message });
    }
  };
// Xóa sản phẩm theo id tự tăng
export const deleteProduct = async (req, res) => {
    try {
      const product = await Product.findOneAndDelete({ id: req.params.id });
  
      if (!product) {
        return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
      }
  
      return res.status(200).json({
        message: "Xóa sản phẩm thành công",
      });
    } catch (error) {
      return res.status(400).json({ message: error.message });
    }
  };
