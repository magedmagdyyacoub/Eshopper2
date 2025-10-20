const express = require("express");
const router = express.Router();
const pool = require("../db");
const upload = require("../middleware/upload");

// Create Category
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const { name, description } = req.body;
    const image_url = req.file ? `/uploads/categories/${req.file.filename}` : null;

    const result = await pool.query(
      "INSERT INTO categories (name, description, image_url) VALUES ($1, $2, $3) RETURNING *",
      [name, description, image_url]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error creating category" });
  }
});

// Read All Categories
router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM categories ORDER BY id DESC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "Error fetching categories" });
  }
});

// Read Single Category
router.get("/:id", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM categories WHERE id=$1", [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: "Category not found" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Error fetching category" });
  }
});

// Update Category
router.put("/:id", upload.single("image"), async (req, res) => {
  try {
    const { name, description } = req.body;
    const image_url = req.file ? `/uploads/categories/${req.file.filename}` : null;

    const result = await pool.query(
      "UPDATE categories SET name=$1, description=$2, image_url=COALESCE($3, image_url) WHERE id=$4 RETURNING *",
      [name, description, image_url, req.params.id]
    );

    if (result.rows.length === 0) return res.status(404).json({ error: "Category not found" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Error updating category" });
  }
});

// Delete Category
router.delete("/:id", async (req, res) => {
  try {
    const result = await pool.query("DELETE FROM categories WHERE id=$1 RETURNING *", [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: "Category not found" });
    res.json({ message: "Category deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Error deleting category" });
  }
});

module.exports = router;
