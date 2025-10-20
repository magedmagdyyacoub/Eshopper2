const express = require("express");
const router = express.Router();
const pool = require("../db");
const { authenticateToken } = require("../jwt");
const bcrypt = require("bcryptjs");
const multer = require("multer");
const path = require("path");

// ================== Multer setup ==================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../public/uploads/profiles"));
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

// ================== GET PROFILE ==================
router.get("/profile", authenticateToken, async (req, res) => {
  try {
    const { id } = req.user;
    const result = await pool.query(
      `SELECT u.id, u.name, u.email, u.role_id, u.image, r.role_name 
       FROM users u LEFT JOIN roles r ON u.role_id = r.id 
       WHERE u.id=$1`,
      [id]
    );
    if (!result.rows.length)
      return res.status(404).json({ message: "User not found" });
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ================== UPDATE PROFILE ==================
router.put(
  "/profile",
  authenticateToken,
  upload.single("image"),
  async (req, res) => {
    try {
      const { id } = req.user;
      const { name, password } = req.body;
      let imagePath;

      if (req.file) {
        imagePath = `/uploads/profiles/${req.file.filename}`;
      }

      // Dynamic update
      let fields = [];
      let values = [];
      let i = 1;

      if (name) {
        fields.push(`name=$${i++}`);
        values.push(name);
      }

      if (password) {
        const hashedPassword = await bcrypt.hash(password, 10);
        fields.push(`password=$${i++}`);
        values.push(hashedPassword);
      }

      if (imagePath) {
        fields.push(`image=$${i++}`);
        values.push(imagePath);
      }

      if (fields.length === 0) {
        return res.status(400).json({ error: "No fields to update" });
      }

      values.push(id);

      const query = `UPDATE users SET ${fields.join(
        ", "
      )}, updated_at=NOW() WHERE id=$${i} RETURNING id, name, email, role_id, image`;
      const result = await pool.query(query, values);

      res.json(result.rows[0]);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Server error" });
    }
  }
);

// ================== GET ALL USERS ==================
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT u.id, u.name, u.email, r.role_name AS role
       FROM users u
       LEFT JOIN roles r ON u.role_id = r.id
       ORDER BY u.id`
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// ================== DELETE USER ==================
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query("DELETE FROM users WHERE id = $1", [id]);
    res.json({ message: "User deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// ================== UPDATE USER (Admin) ==================
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { name, email, role } = req.body;

  try {
    const roleResult = await pool.query(
      "SELECT id FROM roles WHERE role_name=$1",
      [role]
    );
    if (!roleResult.rows.length)
      return res.status(400).json({ error: "Invalid role" });
    const role_id = roleResult.rows[0].id;

    await pool.query(
      "UPDATE users SET name=$1, email=$2, role_id=$3 WHERE id=$4",
      [name, email, role_id, id]
    );

    const updatedUser = await pool.query(
      `SELECT u.id, u.name, u.email, r.role_name AS role
       FROM users u
       LEFT JOIN roles r ON u.role_id = r.id
       WHERE u.id=$1`,
      [id]
    );

    res.json(updatedUser.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// ================== GET ALL ROLES ==================
router.get("/roles", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, role_name FROM roles ORDER BY id"
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
