// routes/artifactRoutes.js

const express = require('express');
const router  = express.Router();

const {
  getArtifacts,
  getArtifactById,
  getAllArtifactsAdmin,
  createArtifact,
  updateArtifact,
  deleteArtifact,
  getEras,
} = require('../controllers/artifactController');

const { protect, restrictTo, optionalAuth } = require('../middleware/authMiddleware');

// ── Public ─────────────────────────────────────────────────────────────────────
// Note: /eras and /admin/all must be declared BEFORE /:id to avoid route conflicts
router.get('/eras', getEras);

// ── Admin only ─────────────────────────────────────────────────────────────────
router.get('/admin/all', protect, restrictTo('admin'), getAllArtifactsAdmin);

// ── Public (with optional auth for unpublished visibility check) ───────────────
router.get('/',    getArtifacts);
router.get('/:id', optionalAuth, getArtifactById);

// ── Admin only — CRUD ──────────────────────────────────────────────────────────
router.post('/',    protect, restrictTo('admin'), createArtifact);
router.put('/:id',  protect, restrictTo('admin'), updateArtifact);
router.delete('/:id', protect, restrictTo('admin'), deleteArtifact);

module.exports = router;
