const express = require("express");
const router = express.Router();
const pool = require("../db");
const Stripe = require("stripe");
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY); // من .env

// ✅ Create Stripe Payment Intent (احتياطي - مش مستخدم حالياً)
router.post("/create-payment-intent", async (req, res) => {
  const { amount } = req.body;
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: "usd",
      automatic_payment_methods: { enabled: true },
    });
    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (err) {
    console.error("Stripe error:", err);
    res.status(500).json({ error: err.message });
  }
});

// ✅ إنشاء الطلب (Cash on Delivery)
router.post("/", async (req, res) => {
  const { userId, fullName, address, phone, paymentMethod, total, paymentStatus } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO orders (user_id, full_name, address, phone, payment_method, total, payment_status)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING id, user_id, full_name, address, phone, payment_method, total, payment_status, created_at`,
      [userId, fullName, address, phone, paymentMethod, total, paymentStatus || "pending"]
    );

    const order = result.rows[0];

    const cartRes = await pool.query(
      `SELECT c.product_id, c.quantity, p.price 
       FROM cart c 
       JOIN products p ON c.product_id = p.id
       WHERE c.user_id = $1`,
      [userId]
    );

    const cartItems = cartRes.rows;

    for (const item of cartItems) {
      await pool.query(
        `INSERT INTO order_items (order_id, product_id, quantity, price) 
         VALUES ($1, $2, $3, $4)`,
        [order.id, item.product_id, item.quantity, item.price]
      );
    }

    await pool.query("DELETE FROM cart WHERE user_id = $1", [userId]);

    res.json({ message: "✅ Order placed successfully", order });
  } catch (err) {
    console.error("Checkout error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// ✅ Stripe Checkout (بطاقة الائتمان)
router.post("/stripe/create-payment", async (req, res) => {
  const { userId, fullName, address, phone, total } = req.body;

  try {
    // إنشاء طلب مبدئي بالحالة "pending"
    const orderRes = await pool.query(
      `INSERT INTO orders (user_id, full_name, address, phone, payment_method, total, payment_status)
       VALUES ($1, $2, $3, $4, 'credit', $5, 'pending')
       RETURNING id`,
      [userId, fullName, address, phone, total]
    );

    const orderId = orderRes.rows[0].id;

    // جلب عناصر السلة
    const cartRes = await pool.query(
      `SELECT c.product_id, c.quantity, p.name, p.price 
       FROM cart c 
       JOIN products p ON c.product_id = p.id
       WHERE c.user_id = $1`,
      [userId]
    );

    const cartItems = cartRes.rows;

    // إنشاء جلسة Stripe Checkout
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items: cartItems.map((item) => ({
        price_data: {
          currency: "usd",
          product_data: {
            name: item.name,
          },
          unit_amount: Math.round(item.price * 100),
        },
        quantity: item.quantity,
      })),
      success_url: `http://localhost:3000/success?orderId=${orderId}`,
      cancel_url: `http://localhost:3000/checkout`,
      metadata: { order_id: orderId, user_id: userId },
    });

    res.json({ url: session.url });
  } catch (err) {
    console.error("Stripe checkout error:", err);
    res.status(500).json({ error: "Failed to create Stripe session" });
  }
});

// ✅ Stripe Webhook لتحديث حالة الدفع تلقائيًا
router.post(
  "/stripe/webhook",
  express.raw({ type: "application/json" }),
  async (req, res) => {
    const sig = req.headers["stripe-signature"];
    const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

    let event;
    try {
      event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
    } catch (err) {
      console.error("⚠️ Webhook signature verification failed:", err.message);
      return res.sendStatus(400);
    }

    if (event.type === "checkout.session.completed") {
      const session = event.data.object;
      const orderId = session.metadata.order_id;

      try {
        await pool.query(`UPDATE orders SET payment_status = 'paid' WHERE id = $1`, [orderId]);
        console.log(`✅ Order #${orderId} marked as paid.`);
      } catch (err) {
        console.error("Error updating order status:", err);
      }
    }

    res.json({ received: true });
  }
);

// ✅ عرض تفاصيل طلب واحد
router.get("/order/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const orderRes = await pool.query(
      `SELECT o.id, o.user_id, o.full_name, o.address, o.phone, 
              o.payment_method, o.payment_status, o.total, o.created_at,
              u.name AS rider_name
       FROM orders o
       LEFT JOIN users u ON o.rider_id = u.id
       LEFT JOIN roles r ON u.role_id = r.id AND r.role_name = 'rider'
       WHERE o.id = $1`,
      [id]
    );

    if (orderRes.rows.length === 0) return res.status(404).json({ error: "Order not found" });

    const order = orderRes.rows[0];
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
    console.error("Error fetching order details:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// ✅ جميع الطلبات للمستخدم
router.get("/:userId", async (req, res) => {
  const { userId } = req.params;
  try {
    const ordersRes = await pool.query(
      `SELECT o.id, o.user_id, o.full_name, o.address, o.phone, 
              o.payment_method, o.payment_status, o.total, o.created_at,
              u.name AS rider_name
       FROM orders o
       LEFT JOIN users u ON o.rider_id = u.id
       LEFT JOIN roles r ON u.role_id = r.id AND r.role_name = 'rider'
       WHERE o.user_id = $1 
       ORDER BY o.created_at DESC`,
      [userId]
    );

    const orders = ordersRes.rows;
    for (let order of orders) {
      const itemsRes = await pool.query(
        `SELECT oi.product_id, oi.quantity, oi.price, p.name, p.image_url 
         FROM order_items oi 
         JOIN products p ON oi.product_id = p.id
         WHERE oi.order_id = $1`,
        [order.id]
      );
      order.items = itemsRes.rows;
    }

    res.json(orders);
  } catch (err) {
    console.error("Error fetching orders:", err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
