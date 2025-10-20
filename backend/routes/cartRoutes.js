const express = require("express");
const router = express.Router();
const pool = require("../db");

// ✅ Get cart items
router.get("/:user_id", async (req, res) => {
  try {
    const { user_id } = req.params;
    const result = await pool.query(
      `SELECT c.product_id, c.quantity, p.name, p.price
       FROM cart c
       JOIN products p ON c.product_id = p.id
       WHERE c.user_id = $1`,
      [user_id]
    );
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching cart:", err);
    res.status(500).json({ error: "Failed to fetch cart" });
  }
});

// ✅ Add to cart
router.post("/add", async (req, res) => {
  try {
    const { user_id, product_id, quantity } = req.body;

    const result = await pool.query(
      `INSERT INTO cart (user_id, product_id, quantity)
       VALUES ($1, $2, $3)
       ON CONFLICT (user_id, product_id)
       DO UPDATE SET quantity = cart.quantity + EXCLUDED.quantity
       RETURNING *`,
      [user_id, product_id, quantity]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error adding to cart:", err);
    res.status(500).json({ error: "Failed to add to cart" });
  }
});

// ✅ Increase quantity
router.put("/increase", async (req, res) => {
  try {
    const { user_id, product_id } = req.body;
    const result = await pool.query(
      `UPDATE cart SET quantity = quantity + 1
       WHERE user_id = $1 AND product_id = $2 RETURNING *`,
      [user_id, product_id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error increasing quantity:", err);
    res.status(500).json({ error: "Failed to increase quantity" });
  }
});

// ✅ Decrease quantity
router.put("/decrease", async (req, res) => {
  try {
    const { user_id, product_id } = req.body;
    const result = await pool.query(
      `UPDATE cart SET quantity = GREATEST(quantity - 1, 1)
       WHERE user_id = $1 AND product_id = $2 RETURNING *`,
      [user_id, product_id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error decreasing quantity:", err);
    res.status(500).json({ error: "Failed to decrease quantity" });
  }
});

// ✅ Remove item
router.delete("/remove", async (req, res) => {
  try {
    const { user_id, product_id } = req.body;
    await pool.query(`DELETE FROM cart WHERE user_id = $1 AND product_id = $2`, [
      user_id,
      product_id,
    ]);
    res.json({ success: true });
  } catch (err) {
    console.error("Error removing item:", err);
    res.status(500).json({ error: "Failed to remove item" });
  }
});

module.exports = router;
