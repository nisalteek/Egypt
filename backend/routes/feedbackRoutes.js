// routes/feedbackRoutes.js

const express = require('express');
const router  = express.Router();

const {
  getFeedback,
  getFeedbackById,
  createFeedback,
  updateFeedback,
  deleteFeedback,
  getAllFeedbackAdmin,
  moderateFeedback,
} = require('../controllers/feedbackController');

const { protect, restrictTo, optionalAuth } = require('../middleware/authMiddleware');

// ── Admin only ─────────────────────────────────────────────────────────────────
router.get('/admin/all', protect, restrictTo('admin'), getAllFeedbackAdmin);

// ── Public ─────────────────────────────────────────────────────────────────────
router.get('/',    getFeedback);
router.get('/:id', getFeedbackById);

// ── Public (optionalAuth: logged-in users auto-fill username) ──────────────────
router.post('/', optionalAuth, createFeedback);

// ── Authenticated ──────────────────────────────────────────────────────────────
router.put('/:id',    protect, updateFeedback);
router.delete('/:id', protect, deleteFeedback);

// ── Admin moderation ───────────────────────────────────────────────────────────
router.patch('/:id/moderate', protect, restrictTo('admin'), moderateFeedback);

module.exports = router;
