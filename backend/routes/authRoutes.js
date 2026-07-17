// routes/authRoutes.js

const express = require('express');
const router  = express.Router();

const {
  registerUser,
  loginUser,
  logoutUser,
  getMe,
  updateProfile,
  changePassword,
  getAllUsers,
  moderateUser,
} = require('../controllers/authController');

const { protect, restrictTo } = require('../middleware/authMiddleware');

// ── Public ─────────────────────────────────────────────────────────────────────
router.post('/register', registerUser);
router.post('/login',    loginUser);
router.post('/logout',   logoutUser);  // clearing cookie doesn't require auth

// ── Authenticated user ─────────────────────────────────────────────────────────
router.get('/me',             protect, getMe);
router.put('/me',             protect, updateProfile);
router.put('/change-password', protect, changePassword);

// ── Admin only ─────────────────────────────────────────────────────────────────
router.get('/users',        protect, restrictTo('admin'), getAllUsers);
router.patch('/users/:id',  protect, restrictTo('admin'), moderateUser);

module.exports = router;
