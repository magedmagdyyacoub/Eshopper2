// routes/adminRoutes.js
const express = require("express");
const router = express.Router();
const pool = require("../db");
const { authenticateToken } = require("../jwt");

// ================= Orders =================
// ✅ GET جميع الأوردرات (سواء متعيّن لها Rider أو لا)
router.get("/orders", authenticateToken, async (req, res) => {
  try {
    const ordersRes = await pool.query(
      `SELECT o.id, o.user_id, o.full_name, o.address, o.phone, o.payment_method,
              o.total AS total_amount, o.status, o.created_at,
              u.name AS rider_name
       FROM orders o
       LEFT JOIN users u ON o.rider_id = u.id
       ORDER BY o.created_at DESC`
    );
    res.json(ordersRes.rows);
  } catch (err) {
    console.error("Error fetching orders:", err.message);
    res.status(500).json({ error: "Server error while fetching orders" });
  }
});

// ✅ GET جميع الأوردرات الغير Assigned
router.get("/orders/unassigned", authenticateToken, async (req, res) => {
  try {
    const ordersRes = await pool.query(
      `SELECT o.id, o.user_id, o.full_name, o.address, o.phone, o.payment_method,
              o.total AS total_amount, o.status, o.created_at
       FROM orders o
       WHERE o.rider_id IS NULL
       ORDER BY o.created_at DESC`
    );
    res.json(ordersRes.rows);
  } catch (err) {
    console.error("Error fetching unassigned orders:", err.message);
    res.status(500).json({ error: "Server error while fetching orders" });
  }
});

// ✅ POST تعيين Rider لأي Order
router.post("/orders/:orderId/assign-rider", authenticateToken, async (req, res) => {
  try {
    const { orderId } = req.params;
    const { riderId } = req.body;

    if (!riderId) return res.status(400).json({ error: "riderId is required" });

    await pool.query(
      "UPDATE orders SET rider_id=$1, status='assigned' WHERE id=$2",
      [riderId, orderId]
    );

    res.json({ message: "Rider assigned successfully" });
  } catch (err) {
    console.error("Error assigning rider:", err.message);
    res.status(500).json({ error: "Server error while assigning rider" });
  }
});

// ✅ GET كل ال Riders
router.get("/users/riders", authenticateToken, async (req, res) => {
  try {
    const ridersRes = await pool.query(
      `SELECT u.id, u.name, u.email 
       FROM users u
       JOIN roles r ON u.role_id = r.id
       WHERE LOWER(r.role_name) = 'rider'`
    );
    res.json(ridersRes.rows);
  } catch (err) {
    console.error("Error fetching riders:", err.message);
    res.status(500).json({ error: "Server error while fetching riders" });
  }
});

module.exports = router;
