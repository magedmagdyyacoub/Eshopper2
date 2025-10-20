// server.js
const express = require("express");
const cors = require("cors");
const path = require("path");
const http = require("http");
const { Server } = require("socket.io");
require("dotenv").config();
const pool = require("./db");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
  },
});

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);
app.use(express.json());

app.use("/uploads", express.static(path.join(__dirname, "public/uploads")));

app.use("/api/user", require("./routes/userRoutes"));
app.use("/oauth", require("./routes/oauthRoutes"));
app.use("/auth", require("./routes/authRoutes"));
app.use("/api/categories", require("./routes/categoryRoutes"));
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/cart", require("./routes/cartRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));
app.use("/api/complaints", require("./routes/complaintRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/riders", require("./routes/riderRoutes"));
app.use("/api/search", require("./routes/searchRoutes"));

// ✅ Socket.io events
io.on("connection", (socket) => {
  console.log("🔗 User connected:", socket.id);

  socket.on("joinComplaint", (complaintId) => {
    socket.join(`complaint_${complaintId}`);
    console.log(`📌 User joined complaint ${complaintId}`);
  });

  // ✅ السيرفر مش بيحفظ تاني هنا، بس بيبث الرسالة اللي جاية من الـ API
  socket.on("sendMessage", (msg) => {
    io.to(`complaint_${msg.complaint_id}`).emit("newMessage", msg);
  });

  socket.on("disconnect", () => {
    console.log("❌ User disconnected:", socket.id);
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () =>
  console.log(`✅ Server running on port ${PORT}`)
);
