const passport = require('passport');
const FacebookStrategy = require('passport-facebook').Strategy;
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const pool = require('./db');
require('dotenv').config();

// Facebook
passport.use(new FacebookStrategy({
    clientID: process.env.FACEBOOK_CLIENT_ID,
    clientSecret: process.env.FACEBOOK_CLIENT_SECRET,
    callbackURL: process.env.FACEBOOK_CALLBACK_URL,
    profileFields: ['id', 'displayName', 'emails']
  },
  async (accessToken, refreshToken, profile, done) => {
    try {
      const email = profile.emails[0].value;
      const oauthId = profile.id;
      let userQuery = await pool.query('SELECT * FROM users WHERE email=$1', [email]);

      let user;
      if (userQuery.rows.length === 0) {
        // get default user role
        const roleResult = await pool.query('SELECT id FROM roles WHERE role_name=$1', ['user']);
        const roleId = roleResult.rows[0].id;

        const insert = await pool.query(
          `INSERT INTO users (name, email, role_id, oauth_provider, oauth_id, created_at, updated_at)
           VALUES ($1, $2, $3, $4, $5, NOW(), NOW()) RETURNING *`,
          [profile.displayName, email, roleId, 'facebook', oauthId]
        );
        user = insert.rows[0];
      } else {
        user = userQuery.rows[0];

        // update oauth_provider & oauth_id if missing
        if (!user.oauth_provider || !user.oauth_id) {
          await pool.query(
            'UPDATE users SET oauth_provider=$1, oauth_id=$2, updated_at=NOW() WHERE id=$3',
            ['facebook', oauthId, user.id]
          );
          user.oauth_provider = 'facebook';
          user.oauth_id = oauthId;
        }
      }

      return done(null, user);
    } catch (err) {
      return done(err, null);
    }
  }
));

// Google
passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_CALLBACK_URL,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const email = profile.emails[0].value;
        const oauthId = profile.id;
        let userQuery = await pool.query('SELECT * FROM users WHERE email=$1', [email]);

        let user;
        if (userQuery.rows.length === 0) {
          // get default user role
          const roleResult = await pool.query('SELECT id FROM roles WHERE role_name=$1', ['user']);
          const roleId = roleResult.rows[0].id;

          const insert = await pool.query(
            `INSERT INTO users (name, email, role_id, oauth_provider, oauth_id, created_at, updated_at)
             VALUES ($1, $2, $3, $4, $5, NOW(), NOW()) RETURNING *`,
            [profile.displayName, email, roleId, 'google', oauthId]
          );
          user = insert.rows[0];
        } else {
          user = userQuery.rows[0];

          // update oauth_provider & oauth_id if missing
          if (!user.oauth_provider || !user.oauth_id) {
            await pool.query(
              'UPDATE users SET oauth_provider=$1, oauth_id=$2, updated_at=NOW() WHERE id=$3',
              ['google', oauthId, user.id]
            );
            user.oauth_provider = 'google';
            user.oauth_id = oauthId;
          }
        }

        return done(null, user);
      } catch (err) {
        return done(err, null);
      }
    }
  )
);

module.exports = passport;
