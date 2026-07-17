// controllers/authController.js

const User                        = require('../models/User');
const { generateToken, clearToken } = require('../utils/generateToken');
const validator                   = require('validator');

// ── Helper: send user payload (no password) ────────────────────────────────────
const sanitizeUser = (user) => ({
  _id:       user._id,
  name:      user.name,
  email:     user.email,
  role:      user.role,
  avatar:    user.avatar,
  bio:       user.bio,
  isActive:  user.isActive,
  createdAt: user.createdAt,
});

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
// ─────────────────────────────────────────────────────────────────────────────
const registerUser = async (req, res, next) => {
  try {
    const { name, email, password, confirmPassword } = req.body;

    // ── Manual validation ──────────────────────────────────────────────────
    const fieldErrors = [];
    if (!name || name.trim().length < 2)
      fieldErrors.push({ field: 'name', message: 'Name must be at least 2 characters.' });
    if (!email || !validator.isEmail(email))
      fieldErrors.push({ field: 'email', message: 'Please provide a valid email address.' });
    if (!password || password.length < 8)
      fieldErrors.push({ field: 'password', message: 'Password must be at least 8 characters.' });
    if (password !== confirmPassword)
      fieldErrors.push({ field: 'confirmPassword', message: 'Passwords do not match.' });

    if (fieldErrors.length > 0) {
      return res.status(422).json({ success: false, message: 'Validation failed.', errors: fieldErrors });
    }

    // ── Duplicate check ────────────────────────────────────────────────────
    const existingUser = await User.findOne({ email: email.toLowerCase().trim() });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'An account with that email already exists.',
      });
    }

    // ── Create user (password hashing happens in pre-save hook) ───────────
    const user = await User.create({
      name:     name.trim(),
      email:    email.toLowerCase().trim(),
      password,
    });

    // ── Issue token ────────────────────────────────────────────────────────
    generateToken(res, user._id);

    return res.status(201).json({
      success: true,
      message: 'Account created successfully. Welcome to Egypt Digital Museum!',
      user: sanitizeUser(user),
    });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Login with email + password
// @route   POST /api/auth/login
// @access  Public
// ─────────────────────────────────────────────────────────────────────────────
const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required.',
      });
    }

    // Include password field (excluded by default via `select: false`)
    const user = await User.findOne({ email: email.toLowerCase().trim() }).select('+password');

    if (!user || !(await user.matchPassword(password))) {
      // Generic message to prevent user enumeration
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message: 'This account has been deactivated. Please contact support.',
      });
    }

    // Update last login timestamp
    user.lastLogin = new Date();
    await user.save({ validateBeforeSave: false });

    generateToken(res, user._id);

    return res.status(200).json({
      success: true,
      message: 'Logged in successfully.',
      user: sanitizeUser(user),
    });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Logout — clear JWT cookie
// @route   POST /api/auth/logout
// @access  Private
// ─────────────────────────────────────────────────────────────────────────────
const logoutUser = (req, res) => {
  clearToken(res);
  return res.status(200).json({ success: true, message: 'Logged out successfully.' });
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Get current authenticated user
// @route   GET /api/auth/me
// @access  Private
// ─────────────────────────────────────────────────────────────────────────────
const getMe = async (req, res, next) => {
  try {
    // req.user is attached by the protect middleware
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }
    return res.status(200).json({ success: true, user: sanitizeUser(user) });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Update current user's profile (name, bio, avatar)
// @route   PUT /api/auth/me
// @access  Private
// ─────────────────────────────────────────────────────────────────────────────
const updateProfile = async (req, res, next) => {
  try {
    const { name, bio, avatar } = req.body;

    // Prevent role escalation through this endpoint
    if (req.body.role || req.body.password || req.body.email) {
      return res.status(400).json({
        success: false,
        message: 'This endpoint cannot be used to change role, email, or password.',
      });
    }

    const updateFields = {};
    if (name  !== undefined) updateFields.name   = name.trim();
    if (bio   !== undefined) updateFields.bio    = bio.trim();
    if (avatar !== undefined) updateFields.avatar = avatar.trim();

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $set: updateFields },
      { new: true, runValidators: true }
    );

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    return res.status(200).json({
      success: true,
      message: 'Profile updated successfully.',
      user: sanitizeUser(user),
    });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Change password
// @route   PUT /api/auth/change-password
// @access  Private
// ─────────────────────────────────────────────────────────────────────────────
const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword, confirmNewPassword } = req.body;

    if (!currentPassword || !newPassword || !confirmNewPassword) {
      return res.status(400).json({
        success: false,
        message: 'currentPassword, newPassword, and confirmNewPassword are all required.',
      });
    }

    if (newPassword.length < 8) {
      return res.status(422).json({
        success: false,
        message: 'New password must be at least 8 characters.',
      });
    }

    if (newPassword !== confirmNewPassword) {
      return res.status(422).json({
        success: false,
        message: 'New passwords do not match.',
      });
    }

    const user = await User.findById(req.user._id).select('+password');
    if (!(await user.matchPassword(currentPassword))) {
      return res.status(401).json({
        success: false,
        message: 'Current password is incorrect.',
      });
    }

    user.password = newPassword;
    await user.save();

    // Re-issue token (old one will now fail changedPasswordAfter check)
    clearToken(res);
    generateToken(res, user._id);

    return res.status(200).json({
      success: true,
      message: 'Password changed successfully. Please log in again on other devices.',
    });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    [ADMIN] Get all users with pagination
// @route   GET /api/auth/users
// @access  Private / Admin
// ─────────────────────────────────────────────────────────────────────────────
const getAllUsers = async (req, res, next) => {
  try {
    const page  = Math.max(parseInt(req.query.page)  || 1, 1);
    const limit = Math.min(parseInt(req.query.limit) || 20, 100);
    const skip  = (page - 1) * limit;

    const filter = {};
    if (req.query.role)     filter.role     = req.query.role;
    if (req.query.isActive) filter.isActive = req.query.isActive === 'true';

    const [users, total] = await Promise.all([
      User.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
      User.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      total,
      page,
      pages: Math.ceil(total / limit),
      users: users.map(sanitizeUser),
    });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    [ADMIN] Toggle user active status or change role
// @route   PATCH /api/auth/users/:id
// @access  Private / Admin
// ─────────────────────────────────────────────────────────────────────────────
const moderateUser = async (req, res, next) => {
  try {
    const { isActive, role } = req.body;

    // Prevent admin from deactivating themselves
    if (req.params.id === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: 'You cannot moderate your own account through this endpoint.',
      });
    }

    const updateFields = {};
    if (typeof isActive === 'boolean') updateFields.isActive = isActive;
    if (role && ['user', 'admin'].includes(role)) updateFields.role = role;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { $set: updateFields },
      { new: true, runValidators: true }
    );

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    return res.status(200).json({
      success: true,
      message: 'User updated.',
      user: sanitizeUser(user),
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  getMe,
  updateProfile,
  changePassword,
  getAllUsers,
  moderateUser,
};
