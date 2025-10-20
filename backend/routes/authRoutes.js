const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const pool = require('../db');
const { generateToken } = require('../jwt');

// Password validation
const isStrongPassword = (password) => {
  const regex =
    /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;
  return regex.test(password);
};

// ========================== REGISTER ==========================
router.post('/register', async (req, res) => {
  const { name, email, password, role } = req.body;

  if (!isStrongPassword(password)) {
    return res.status(400).json({
      error:
        'Password must be at least 8 characters and include uppercase, lowercase, number, and special character.',
    });
  }

  try {
    // Check if email exists
    const existing = await pool.query('SELECT id FROM users WHERE email=$1', [email]);
    if (existing.rows.length > 0) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // Get role id (default 'user' if not provided)
    const roleResult = await pool.query(
      'SELECT id, role_name FROM roles WHERE role_name=$1',
      [role || 'user']
    );
    if (!roleResult.rows.length) {
      return res.status(400).json({ error: 'Invalid role' });
    }

    const roleId = roleResult.rows[0].id;
    const roleName = roleResult.rows[0].role_name.toLowerCase(); // normalize

    const user = await pool.query(
      'INSERT INTO users(name, email, password, role_id) VALUES($1,$2,$3,$4) RETURNING id, name, email, role_id',
      [name, email, hashedPassword, roleId]
    );

    const token = generateToken({
      id: user.rows[0].id,
      role: roleName,
    });

    res.json({
      token,
      role: roleName,
      user: {
        id: user.rows[0].id,
        name: user.rows[0].name,
        email: user.rows[0].email,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: err.message });
  }
});

// ========================== LOGIN ==========================
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const result = await pool.query(
      `SELECT u.id, u.name, u.email, u.password, r.role_name
       FROM users u
       LEFT JOIN roles r ON u.role_id = r.id
       WHERE u.email=$1`,
      [email]
    );

    if (!result.rows.length) {
      return res.status(400).json({ error: 'Invalid email or password' });
    }

    const user = result.rows[0];

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(400).json({ error: 'Invalid email or password' });
    }

    const roleName = user.role_name.toLowerCase(); // normalize role

    const token = generateToken({
      id: user.id,
      role: roleName,
    });

    res.json({
      token,
      role: roleName,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
