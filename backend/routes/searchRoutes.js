const express = require("express");
const router = express.Router();
const pool = require("../db");

// ✅ Search products & categories
router.get("/", async (req, res) => {
  const { query } = req.query;
  try {
    const products = await pool.query(
      "SELECT * FROM products WHERE name ILIKE $1 OR description ILIKE $1",
      [`%${query}%`]
    );

    const categories = await pool.query(
      "SELECT * FROM categories WHERE name ILIKE $1",
      [`%${query}%`]
    );

    res.json({
      products: products.rows,
      categories: categories.rows,
    });
  } catch (error) {
    console.error("Search error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
