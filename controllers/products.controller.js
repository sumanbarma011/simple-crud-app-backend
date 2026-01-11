import Product from "../models/product.model.js";

const productsController = {};
// GET ALL THE PRODUCTS OBTAINED FROM THE DATABASE
productsController.getProduct = async (req, res) => {
  try {
    const products = await Product.find({});
    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({ message: err });
  }
};
// GET A PARTICULAR PRODUCT FROM THE ID

productsController.getProducts = async (req, res) => {
  try {
    console.log(req.params.id);
    const { id } = req.params;

    const singleProduct = await Product.findById(id);
    console.log(singleProduct);
    if (singleProduct) {
      res.status(200).json(singleProduct);
    } else {
      res.status(404).json({ message: "404 not found" });
    }
  } catch (err) {
    res.status(500).json({ message: err });
  }
};
// POST THE PRODUCTS AND SAVE IT ON THE DATABASE
productsController.createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(200).json(product);
  } catch (err) {
    res.status(500).json({ message: err });
  }
};

// UPDATE A PRODUCT
productsController.updateProduct = async (req, res) => {
  console.log(req.params);
  const id = req.params.id;
  const product = await Product.findByIdAndUpdate(id, req.body);
  if (!product) {
    return res.status(400).json({ message: "Product is not found" });
  }
  const updateProduct = await Product.findById(id);
  res.status(201).json(updateProduct);
};
// DELETE A PRODUCT

productsController.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndDelete(id);
    if (!product) {
      return res.status(404).json({ message: "Product is not available" });
    }
    const deletedProduct = await Product.findById(id);
    res.status(201).json(deletedProduct);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
export default productsController;
