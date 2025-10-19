import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db";
import Product from "./models/Product";

dotenv.config();

const app = express();

app.post("/products", async (req, res) => {
  const products = req.body; //user will send this data
  if (!products.name || !products.price || !products.image) {
    return res
      .status(400)
      .json({
        success: false,
        message: "Please provide all the required fields",
      });
  }

  const newProduct = new Product(products);

  try {
    await newProduct.save();
    res
      .status(201)
      .json({
        success: true,
        message: "Product added successfully",
        data: newProduct,
      });
  } catch (error) {
    console.error("Error in Create product", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
});

app.listen(5000, () => {
  connectDB();
  console.log("Server is running on port 5000");
});
