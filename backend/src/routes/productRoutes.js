const express = require("express");
const router = express.Router();
const cache = require("../middleware/cache");
const {
  getProducts,
  getProductById,
  createProduct,
} = require("../controllers/productController");

router.get("/", cache("products"), getProducts);
router.get("/:id", cache("products"), getProductById);
router.post("/", createProduct);

module.exports = router;
