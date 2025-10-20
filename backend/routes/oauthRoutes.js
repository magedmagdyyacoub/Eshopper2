const express = require('express');
const router = express.Router();
const passport = require('../passport');
const pool = require('../db');
const { generateToken } = require('../jwt');

// Facebook
router.get('/facebook', passport.authenticate('facebook', { scope: ['email'] }));

router.get(
  '/facebook/callback',
  passport.authenticate('facebook', { session: false }),
  async (req, res) => {
    if (!req.user) {
      return res.send('فشل تسجيل الدخول عبر Facebook');
    }

    try {
      // get role_name from DB
      const roleResult = await pool.query(
        'SELECT role_name FROM roles WHERE id=$1',
        [req.user.role_id]
      );
      const role = roleResult.rows[0]?.role_name || 'user';

      const token = generateToken({ id: req.user.id, role });

      res.send(`
        <script>
          window.opener.postMessage(
            { token: '${token}', role: '${role}' },
            'http://localhost:3000'
          );
          window.close();
        </script>
      `);
    } catch (err) {
      console.error(err);
      res.send('Error generating token');
    }
  }
);

// Google
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

router.get(
  '/google/callback',
  passport.authenticate('google', { session: false }),
  async (req, res) => {
    if (!req.user) {
      return res.send('فشل تسجيل الدخول عبر Google');
    }

    try {
      const roleResult = await pool.query(
        'SELECT role_name FROM roles WHERE id=$1',
        [req.user.role_id]
      );
      const role = roleResult.rows[0]?.role_name || 'user';

      const token = generateToken({ id: req.user.id, role });

      res.send(`
        <script>
          window.opener.postMessage(
            { token: '${token}', role: '${role}' },
            'http://localhost:3000'
          );
          window.close();
        </script>
      `);
    } catch (err) {
      console.error(err);
      res.send('Error generating token');
    }
  }
);

module.exports = router;
