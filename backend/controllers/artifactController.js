// controllers/artifactController.js

const Artifact = require('../models/Artifact');

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Get all published artifacts (paginated, filterable, searchable)
// @route   GET /api/artifacts
// @access  Public
// ─────────────────────────────────────────────────────────────────────────────
const getArtifacts = async (req, res, next) => {
  try {
    const page   = Math.max(parseInt(req.query.page)  || 1, 1);
    const limit  = Math.min(parseInt(req.query.limit) || 12, 50);
    const skip   = (page - 1) * limit;

    const filter = { isPublished: true };

    // Free-text search (uses compound text index)
    if (req.query.search) {
      filter.$text = { $search: req.query.search };
    }

    // Filter by era
    if (req.query.era) {
      filter.era = { $regex: req.query.era, $options: 'i' };
    }

    // Filter by tag
    if (req.query.tag) {
      filter.tags = req.query.tag;
    }

    // Sort options
    const sortOptions = {
      newest:     { createdAt: -1 },
      oldest:     { createdAt:  1 },
      timeline:   { yearApprox: 1 },
      popular:    { viewCount: -1 },
    };
    const sort = sortOptions[req.query.sort] || { yearApprox: 1 };

    const [artifacts, total] = await Promise.all([
      Artifact.find(filter)
        .populate('createdBy', 'name')
        .sort(sort)
        .skip(skip)
        .limit(limit)
        .lean(),
      Artifact.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      total,
      page,
      pages: Math.ceil(total / limit),
      artifacts,
    });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Get single artifact by ID (increments view count)
// @route   GET /api/artifacts/:id
// @access  Public
// ─────────────────────────────────────────────────────────────────────────────
const getArtifactById = async (req, res, next) => {
  try {
    const artifact = await Artifact.findByIdAndUpdate(
      req.params.id,
      { $inc: { viewCount: 1 } },
      { new: true }
    ).populate('createdBy', 'name');

    if (!artifact) {
      return res.status(404).json({ success: false, message: 'Artifact not found.' });
    }

    if (!artifact.isPublished) {
      // Non-admins cannot view unpublished artifacts
      if (!req.user || req.user.role !== 'admin') {
        return res.status(404).json({ success: false, message: 'Artifact not found.' });
      }
    }

    return res.status(200).json({ success: true, artifact });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    [ADMIN] Get ALL artifacts (including unpublished)
// @route   GET /api/artifacts/admin/all
// @access  Private / Admin
// ─────────────────────────────────────────────────────────────────────────────
const getAllArtifactsAdmin = async (req, res, next) => {
  try {
    const page  = Math.max(parseInt(req.query.page)  || 1, 1);
    const limit = Math.min(parseInt(req.query.limit) || 20, 100);
    const skip  = (page - 1) * limit;

    const [artifacts, total] = await Promise.all([
      Artifact.find({})
        .populate('createdBy', 'name email')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Artifact.countDocuments({}),
    ]);

    return res.status(200).json({ success: true, total, page, pages: Math.ceil(total / limit), artifacts });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    [ADMIN] Create a new artifact
// @route   POST /api/artifacts
// @access  Private / Admin
// ─────────────────────────────────────────────────────────────────────────────
const createArtifact = async (req, res, next) => {
  try {
    const {
      title, era, yearApprox, description, shortDescription,
      mediumUrl, mediumType, thumbnailUrl, tags, dynamicCoordinates, museum, isPublished,
    } = req.body;

    const artifact = await Artifact.create({
      title,
      era,
      yearApprox,
      description,
      shortDescription,
      mediumUrl,
      mediumType,
      thumbnailUrl,
      tags,
      dynamicCoordinates,
      museum,
      isPublished,
      createdBy: req.user._id,
    });

    return res.status(201).json({
      success: true,
      message: 'Artifact created successfully.',
      artifact,
    });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    [ADMIN] Update an artifact
// @route   PUT /api/artifacts/:id
// @access  Private / Admin
// ─────────────────────────────────────────────────────────────────────────────
const updateArtifact = async (req, res, next) => {
  try {
    const allowedFields = [
      'title', 'era', 'yearApprox', 'description', 'shortDescription',
      'mediumUrl', 'mediumType', 'thumbnailUrl', 'tags',
      'dynamicCoordinates', 'museum', 'isPublished',
    ];

    const updateData = {};
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) updateData[field] = req.body[field];
    });

    const artifact = await Artifact.findByIdAndUpdate(
      req.params.id,
      { $set: updateData },
      { new: true, runValidators: true }
    );

    if (!artifact) {
      return res.status(404).json({ success: false, message: 'Artifact not found.' });
    }

    return res.status(200).json({ success: true, message: 'Artifact updated.', artifact });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    [ADMIN] Delete an artifact
// @route   DELETE /api/artifacts/:id
// @access  Private / Admin
// ─────────────────────────────────────────────────────────────────────────────
const deleteArtifact = async (req, res, next) => {
  try {
    const artifact = await Artifact.findByIdAndDelete(req.params.id);

    if (!artifact) {
      return res.status(404).json({ success: false, message: 'Artifact not found.' });
    }

    return res.status(200).json({ success: true, message: 'Artifact deleted successfully.' });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Get all unique eras (for filter dropdowns)
// @route   GET /api/artifacts/eras
// @access  Public
// ─────────────────────────────────────────────────────────────────────────────
const getEras = async (req, res, next) => {
  try {
    const eras = await Artifact.distinct('era', { isPublished: true });
    return res.status(200).json({ success: true, eras: eras.sort() });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getArtifacts,
  getArtifactById,
  getAllArtifactsAdmin,
  createArtifact,
  updateArtifact,
  deleteArtifact,
  getEras,
};
