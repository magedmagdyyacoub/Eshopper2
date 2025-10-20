const express = require("express");
const router = express.Router();
const pool = require("../db");
const upload = require("../middleware/upload");

// 🟢 GET all products with pagination + optional search
router.get("/", async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 9;
  const offset = (page - 1) * limit;
  const search = req.query.search || null;

  try {
    let totalQuery = "SELECT COUNT(*) FROM products";
    let dataQuery = `
      SELECT p.*, c.name AS category_name
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
    `;
    let totalValues = [];
    let dataValues = [];

    if (search) {
      totalQuery += " WHERE p.name ILIKE $1 OR p.description ILIKE $1";
      dataQuery += " WHERE p.name ILIKE $1 OR p.description ILIKE $1";
      totalValues.push(`%${search}%`);
      dataValues.push(`%${search}%`);
    }

    // إضافة pagination placeholders
    if (search) {
      dataQuery += " ORDER BY p.id DESC LIMIT $2 OFFSET $3";
      dataValues.push(limit, offset);
    } else {
      dataQuery += " ORDER BY p.id DESC LIMIT $1 OFFSET $2";
      dataValues = [limit, offset];
    }

    // جلب عدد المنتجات الكلي
    const totalResult = await pool.query(totalQuery, totalValues);
    const totalProducts = parseInt(totalResult.rows[0].count);
    const totalPages = Math.ceil(totalProducts / limit);

    // جلب المنتجات
    const productsResult = await pool.query(dataQuery, dataValues);

    res.json({
      products: productsResult.rows,
      totalPages,
      currentPage: page,
    });
  } catch (err) {
    console.error("Error fetching products:", err);
    res.status(500).json({ error: "Server error" });
  }
});


// 🟢 CREATE product
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const { name, price, category_id } = req.body;
    const image_url = req.file ? `/uploads/products/${req.file.filename}` : null;

    if (!name || !price || !category_id) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const newProduct = await pool.query(
      "INSERT INTO products (name, price, category_id, image_url) VALUES ($1, $2, $3, $4) RETURNING *",
      [name, price, category_id, image_url]
    );

    res.json(newProduct.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Server error" });
  }
});

// 🟢 UPDATE product
router.put("/:id", upload.single("image"), async (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, category_id } = req.body;
    const image_url = req.file ? `/uploads/products/${req.file.filename}` : null;

    let query =
      "UPDATE products SET name=$1, price=$2, category_id=$3 WHERE id=$4 RETURNING *";
    let values = [name, price, category_id, id];

    if (image_url) {
      query =
        "UPDATE products SET name=$1, price=$2, category_id=$3, image_url=$4 WHERE id=$5 RETURNING *";
      values = [name, price, category_id, image_url, id];
    }

    const updated = await pool.query(query, values);

    if (updated.rows.length === 0) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.json(updated.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Server error" });
  }
});

// 🟢 DELETE product
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await pool.query("DELETE FROM products WHERE id=$1 RETURNING *", [id]);

    if (deleted.rows.length === 0) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.json({ message: "Product deleted" });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Server error" });
  }
});

// 🟢 Get random 6 products
router.get("/random", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT p.*, c.name as category_name 
      FROM products p
      JOIN categories c ON p.category_id = c.id
      ORDER BY RANDOM()
      LIMIT 6
    `);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🟢 Get last 6 added products
router.get("/latest", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT p.*, c.name as category_name 
      FROM products p
      JOIN categories c ON p.category_id = c.id
      ORDER BY p.created_at DESC
      LIMIT 6
    `);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🟢 Get products by category with pagination
router.get("/category/:id", async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 9;
  const offset = (page - 1) * limit;

  try {
    const totalResult = await pool.query(
      "SELECT COUNT(*) FROM products WHERE category_id = $1",
      [req.params.id]
    );
    const totalProducts = parseInt(totalResult.rows[0].count);
    const totalPages = Math.ceil(totalProducts / limit);

    const result = await pool.query(
      `SELECT p.*, c.name as category_name 
       FROM products p
       JOIN categories c ON p.category_id = c.id
       WHERE c.id = $1
       ORDER BY p.id DESC
       LIMIT $2 OFFSET $3`,
      [req.params.id, limit, offset]
    );

    res.json({
      products: result.rows,
      totalPages,
      currentPage: page,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🟢 Get single product by ID
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `SELECT p.*, c.name as category_name
       FROM products p
       LEFT JOIN categories c ON p.category_id = c.id
       WHERE p.id = $1`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error fetching product:", err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
