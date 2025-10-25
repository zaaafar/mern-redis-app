const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const { redisClient } = require("./src/config/redisClient");

require("dotenv").config();
const productRoutes = require("./src/routes/productRoutes");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/products", productRoutes);

const PORT = process.env.PORT || 5000;
const MONGO_URI =
  process.env.MONGO_URI || "mongodb://127.0.0.1:27017/ecommerce";

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("Mongo error", err));

redisClient.connect().then(() => console.log("Redis connected"));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
