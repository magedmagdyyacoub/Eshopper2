// routes/complaintRoutes.js
const express = require("express");
const router = express.Router();
const pool = require("../db");

// ✅ POST Complaint (Add new complaint)
router.post("/", async (req, res) => {
  try {
    const { user_id, order_id, message } = req.body;

    const existing = await pool.query(
      "SELECT * FROM complaints WHERE user_id = $1 AND order_id = $2",
      [user_id, order_id]
    );

    if (existing.rows.length > 0) {
      return res
        .status(400)
        .json({ error: "Complaint already exists for this order." });
    }

    const result = await pool.query(
      `INSERT INTO complaints (user_id, order_id, message, status, has_reply, created_at)
       VALUES ($1, $2, $3, 'pending', FALSE, NOW())
       RETURNING *`,
      [user_id, order_id, message]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("Error inserting complaint:", err);
    res.status(500).json({ error: "Failed to send complaint" });
  }
});

// ✅ GET all complaints
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT c.id, c.user_id, u.name AS user_name, c.order_id, c.message, 
             c.status, c.created_at, c.has_reply
      FROM complaints c
      JOIN users u ON c.user_id = u.id
      ORDER BY c.created_at DESC
    `);
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching complaints:", err);
    res.status(500).json({ error: "Failed to fetch complaints" });
  }
});

// ✅ GET single complaint
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `SELECT c.id, c.user_id, u.name AS user_name, c.order_id, c.message, c.status, c.created_at, c.has_reply
       FROM complaints c
       JOIN users u ON c.user_id = u.id
       WHERE c.id = $1`,
      [id]
    );

    if (result.rows.length === 0)
      return res.status(404).json({ error: "Complaint not found" });

    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error fetching complaint:", err);
    res.status(500).json({ error: "Failed to fetch complaint" });
  }
});


// ✅ GET messages for a complaint
router.get("/:id/messages", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `SELECT id, complaint_id, sender, message, created_at
       FROM complaint_messages
       WHERE complaint_id = $1
       ORDER BY created_at ASC`,
      [id]
    );

    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching messages:", err);
    res.status(500).json({ error: "Failed to fetch messages" });
  }
});

// ✅ POST new message to a complaint
router.post("/:id/messages", async (req, res) => {
  try {
    const { id } = req.params; // complaint_id
    const { sender, message } = req.body;

    if (!sender || !message) {
      return res.status(400).json({ error: "Sender and message are required" });
    }

    const result = await pool.query(
      `INSERT INTO complaint_messages (complaint_id, sender, message, created_at)
       VALUES ($1, $2, $3, NOW())
       RETURNING *`,
      [id, sender, message]
    );

    // ✅ لو المرسل خدمة عملاء → حدث has_reply
    if (sender === "customerservice") {
      await pool.query(
        `UPDATE complaints SET has_reply = TRUE WHERE id = $1`,
        [id]
      );
    }

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("Error sending message:", err);
    res.status(500).json({ error: "Failed to send message" });
  }
});

// ✅ Get order details for a complaint
router.get("/:complaintId/order", async (req, res) => {
  const { complaintId } = req.params;

  try {
    // هات ال order_id من جدول complaints
    const complaintRes = await pool.query(
      "SELECT order_id FROM complaints WHERE id = $1",
      [complaintId]
    );

    if (complaintRes.rows.length === 0) {
      return res.status(404).json({ error: "Complaint not found" });
    }

    const orderId = complaintRes.rows[0].order_id;

    // هات بيانات الأوردر
    const orderRes = await pool.query(
      `SELECT id, user_id, full_name, address, phone, payment_method, total, status, created_at
       FROM orders
       WHERE id = $1`,
      [orderId]
    );

    if (orderRes.rows.length === 0) {
      return res.status(404).json({ error: "Order not found" });
    }

    const order = orderRes.rows[0];

    // هات تفاصيل المنتجات
    const itemsRes = await pool.query(
      `SELECT oi.product_id, oi.quantity, oi.price, p.name, p.image_url
       FROM order_items oi
       JOIN products p ON oi.product_id = p.id
       WHERE oi.order_id = $1`,
      [order.id]
    );

    order.items = itemsRes.rows;

    res.json(order);
  } catch (err) {
    console.error("Error fetching order for complaint:", err);
    res.status(500).json({ error: "Server error" });
  }
});
// routes/complaints.js
router.put("/:id/resolve", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `UPDATE complaints SET status = 'resolved' WHERE id = $1 RETURNING *`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Complaint not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error resolving complaint:", err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
