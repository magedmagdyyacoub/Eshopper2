// routes/riderRoutes.js
const express = require("express");
const router = express.Router();
const pool = require("../db");
const { authenticateToken } = require("../jwt");

// ✅ GET جميع الأوردرات الخاصة بـ Rider الحالي
router.get("/orders", authenticateToken, async (req, res) => {
  try {
    const riderId = req.user.id; // جاي من الـ JWT
    const ordersRes = await pool.query(
      `SELECT o.id, o.full_name, o.address, o.phone, o.payment_method,
              o.total AS total_amount, o.status, o.created_at
       FROM orders o
       WHERE o.rider_id = $1
       ORDER BY o.created_at DESC`,
      [riderId]
    );
    res.json(ordersRes.rows);
  } catch (err) {
    console.error("Error fetching rider orders:", err.message);
    res.status(500).json({ error: "Server error while fetching rider orders" });
  }
});

// ✅ PUT تحديث حالة الأوردر (مثلاً Delivered)
router.put("/orders/:orderId/status", authenticateToken, async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;
    const riderId = req.user.id;

    if (!["assigned", "in-progress", "delivered"].includes(status)) {
      return res.status(400).json({ error: "Invalid status" });
    }

    // تأكد إن الأوردر ده متعيّن على نفس الـ Rider
    const checkOrder = await pool.query(
      "SELECT * FROM orders WHERE id=$1 AND rider_id=$2",
      [orderId, riderId]
    );
    if (checkOrder.rows.length === 0) {
      return res.status(403).json({ error: "Unauthorized to update this order" });
    }

    await pool.query("UPDATE orders SET status=$1 WHERE id=$2", [status, orderId]);

    res.json({ message: "Order status updated successfully" });
  } catch (err) {
    console.error("Error updating order status:", err.message);
    res.status(500).json({ error: "Server error while updating order status" });
  }
});

module.exports = router;
