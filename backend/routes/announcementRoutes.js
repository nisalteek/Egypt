// routes/announcementRoutes.js

const express = require('express');
const router  = express.Router();

const {
  getAnnouncements,
  getAnnouncementById,
  getAllAnnouncementsAdmin,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
} = require('../controllers/announcementController');

const { protect, restrictTo, optionalAuth } = require('../middleware/authMiddleware');

// ── Admin only ─────────────────────────────────────────────────────────────────
router.get('/admin/all', protect, restrictTo('admin'), getAllAnnouncementsAdmin);

// ── Public ─────────────────────────────────────────────────────────────────────
router.get('/',    getAnnouncements);
router.get('/:id', optionalAuth, getAnnouncementById);

// ── Admin only — CRUD ──────────────────────────────────────────────────────────
router.post('/',    protect, restrictTo('admin'), createAnnouncement);
router.put('/:id',  protect, restrictTo('admin'), updateAnnouncement);
router.delete('/:id', protect, restrictTo('admin'), deleteAnnouncement);

module.exports = router;
