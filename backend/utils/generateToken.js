// utils/generateToken.js — creates a signed JWT and sets it in an HttpOnly cookie

const jwt = require('jsonwebtoken');

/**
 * Sign a JWT and attach it to an HttpOnly cookie on the response.
 *
 * @param {Object} res      - Express response object
 * @param {string} userId   - MongoDB ObjectId string for the user
 * @returns {string}        - The signed JWT (also stored in cookie)
 */
const generateToken = (res, userId) => {
  const token = jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });

  const isProduction = process.env.NODE_ENV === 'production';
  const sevenDaysMs  = 7 * 24 * 60 * 60 * 1000;

  res.cookie('jwt', token, {
    httpOnly: true,                         // not accessible via JS — XSS mitigation
    secure: isProduction,                   // HTTPS only in production
    sameSite: isProduction ? 'None' : 'Lax', // cross-site cookie (Netlify → Render)
    maxAge: sevenDaysMs,
  });

  return token;
};

/**
 * Clear the JWT cookie (logout helper).
 */
const clearToken = (res) => {
  res.cookie('jwt', '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'None' : 'Lax',
    expires: new Date(0),
  });
};

module.exports = { generateToken, clearToken };
