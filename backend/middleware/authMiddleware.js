// middleware/authMiddleware.js

const jwt  = require('jsonwebtoken');
const User = require('../models/User');

/**
 * protect — verifies JWT from HttpOnly cookie or Authorization header.
 * Attaches the decoded user to req.user.
 */
const protect = async (req, res, next) => {
  try {
    let token;

    // 1. Try HttpOnly cookie first (preferred)
    if (req.cookies && req.cookies.jwt) {
      token = req.cookies.jwt;
    }
    // 2. Fallback: Bearer token in Authorization header (useful for API clients)
    else if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Not authenticated. Please log in to access this resource.',
      });
    }

    // Verify token signature and expiry
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (jwtError) {
      if (jwtError.name === 'TokenExpiredError') {
        return res.status(401).json({ success: false, message: 'Session expired. Please log in again.' });
      }
      return res.status(401).json({ success: false, message: 'Invalid token. Please log in again.' });
    }

    // Fetch fresh user from DB (ensures deactivated users are rejected)
    const currentUser = await User.findById(decoded.id).select('-password');

    if (!currentUser) {
      return res.status(401).json({
        success: false,
        message: 'The user associated with this token no longer exists.',
      });
    }

    if (!currentUser.isActive) {
      return res.status(403).json({
        success: false,
        message: 'This account has been deactivated. Contact support.',
      });
    }

    // Check if password was changed after the token was issued
    if (currentUser.changedPasswordAfter(decoded.iat)) {
      return res.status(401).json({
        success: false,
        message: 'Password was recently changed. Please log in again.',
      });
    }

    req.user = currentUser;
    next();
  } catch (error) {
    console.error('protect middleware error:', error);
    return res.status(500).json({ success: false, message: 'Server error during authentication.' });
  }
};

/**
 * restrictTo — role-based access control factory.
 * Usage: router.delete('/users/:id', protect, restrictTo('admin'), controller)
 *
 * @param {...string} roles - Allowed roles (e.g. 'admin', 'user')
 */
const restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'You do not have permission to perform this action.',
      });
    }
    next();
  };
};

/**
 * optionalAuth — same as protect but does NOT reject unauthenticated requests.
 * Useful for routes that behave differently for logged-in vs guest users.
 */
const optionalAuth = async (req, res, next) => {
  try {
    let token;
    if (req.cookies && req.cookies.jwt) {
      token = req.cookies.jwt;
    } else if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) return next(); // no token — proceed as guest

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user    = await User.findById(decoded.id).select('-password');
    if (user && user.isActive) req.user = user;

    next();
  } catch {
    // Invalid token — just proceed as guest
    next();
  }
};

module.exports = { protect, restrictTo, optionalAuth };
