const express = require("express");
const app = express();
const path = require("path");

// Product Data
const products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 45000, inStock: true },
  { id: 2, name: "Office Chair", category: "Furniture", price: 8000, inStock: false },
  { id: 3, name: "Headphones", category: "Accessories", price: 2500, inStock: true },
  { id: 4, name: "Coffee Table", category: "Furniture", price: 6000, inStock: true },
  { id: 5, name: "Smartphone", category: "Electronics", price: 25000, inStock: false }
];

// Serve static files
app.use(express.static(path.join(__dirname, "public")));

// GET /products
app.get("/products", (req, res) => {
  res.json(products);
});

// GET /products/categories
app.get("/products/categories", (req, res) => {
  const categories = [...new Set(products.map(p => p.category))];
  res.json({ categories });
});

// GET /products/instock
app.get("/products/instock", (req, res) => {
  const inStockProducts = products.filter(p => p.inStock === true);
  res.json(inStockProducts);
});

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});