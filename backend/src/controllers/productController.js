const Product = require("../models/Product");
const { flushKeysByPattern } = require("../config/redisClient");

// GET all products (cached)
const getProducts = async (req, res, next) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    next(err);
  }
};

// GET single product by ID (cached)
const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    next(err);
  }
};

// CREATE a new product (invalidates cache)
const createProduct = async (req, res, next) => {
  try {
    const { name, description, price, category, stock, image } = req.body;
    if (!name || !price)
      return res.status(400).json({ message: "Name and price are required" });

    const product = await Product.create({
      name,
      description,
      price,
      category,
      stock,
      image,
    });

    await flushKeysByPattern("products:*");
    res.status(201).json(product);
  } catch (err) {
    next(err);
  }
};

module.exports = { getProducts, getProductById, createProduct };
