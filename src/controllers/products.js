import Product from "../models/products.js";

// Lấy tất cả sản phẩm
export const getAllProduct = async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json({
      message: "Lấy danh sách sản phẩm thành công",
      data: products,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Lấy sản phẩm theo id
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product)
      return res.status(404).json({ message: "Không tìm thấy sản phẩm" });

    res.json({
      message: "Lấy sản phẩm thành công",
      data: product,
    });
  } catch (error) {
    res.status(400).json({ message: "ID không hợp lệ hoặc lỗi hệ thống" });
  }
};

// Thêm sản phẩm
export const createProduct = async (req, res) => {
  try {
    const newProduct = await Product.create(req.body);
    res.status(201).json({
      message: "Thêm sản phẩm thành công",
      data: newProduct,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Cập nhật sản phẩm
export const updateProduct = async (req, res) => {
  try {
    if (req.body._id) delete req.body._id;

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedProduct)
      return res.status(404).json({ message: "Không tìm thấy sản phẩm" });

    res.status(200).json({
      message: "Cập nhật sản phẩm thành công",
      data: updatedProduct,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Xóa sản phẩm
export const deleteProduct = async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted)
      return res.status(404).json({ message: "Không tìm thấy sản phẩm" });

    res.status(200).json({ message: "Xóa sản phẩm thành công" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


