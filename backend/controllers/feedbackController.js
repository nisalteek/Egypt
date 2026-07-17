// controllers/feedbackController.js

const crypto   = require('crypto');
const Feedback = require('../models/Feedback');

// Helper: hash an IP address for spam tracking (never store raw IPs)
const hashIp = (ip) =>
  crypto.createHash('sha256').update(ip + process.env.JWT_SECRET).digest('hex');

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Get approved, non-flagged feedback (paginated)
// @route   GET /api/feedback
// @access  Public
// ─────────────────────────────────────────────────────────────────────────────
const getFeedback = async (req, res, next) => {
  try {
    const page  = Math.max(parseInt(req.query.page)  || 1, 1);
    const limit = Math.min(parseInt(req.query.limit) || 15, 50);
    const skip  = (page - 1) * limit;

    const filter = { isApproved: true, isFlagged: false };

    // Optional: filter by artifact
    if (req.query.artifactId) filter.artifactId = req.query.artifactId;

    // Optional: filter by minimum rating
    if (req.query.minRating) {
      filter.rating = { $gte: parseInt(req.query.minRating) };
    }

    const [feedbackList, total] = await Promise.all([
      Feedback.find(filter)
        .populate('userId', 'name avatar')
        .populate('artifactId', 'title')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Feedback.countDocuments(filter),
    ]);

    // Aggregate average rating for the current filter set
    const ratingAgg = await Feedback.aggregate([
      { $match: filter },
      { $group: { _id: null, avgRating: { $avg: '$rating' }, count: { $sum: 1 } } },
    ]);

    const stats = ratingAgg[0]
      ? { avgRating: +ratingAgg[0].avgRating.toFixed(2), count: ratingAgg[0].count }
      : { avgRating: 0, count: 0 };

    return res.status(200).json({
      success: true,
      total,
      page,
      pages: Math.ceil(total / limit),
      stats,
      feedback: feedbackList,
    });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Get a single feedback entry
// @route   GET /api/feedback/:id
// @access  Public
// ─────────────────────────────────────────────────────────────────────────────
const getFeedbackById = async (req, res, next) => {
  try {
    const feedback = await Feedback.findById(req.params.id)
      .populate('userId', 'name avatar')
      .populate('artifactId', 'title');

    if (!feedback) {
      return res.status(404).json({ success: false, message: 'Feedback not found.' });
    }

    return res.status(200).json({ success: true, feedback });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Submit new feedback (authenticated or guest)
// @route   POST /api/feedback
// @access  Public (guest-friendly)
// ─────────────────────────────────────────────────────────────────────────────
const createFeedback = async (req, res, next) => {
  try {
    const { username, message, rating, artifactId } = req.body;

    // Basic validation
    const errors = [];
    if (!username || username.trim().length < 2)
      errors.push({ field: 'username', message: 'Display name must be at least 2 characters.' });
    if (!message || message.trim().length < 10)
      errors.push({ field: 'message', message: 'Message must be at least 10 characters.' });
    if (!rating || isNaN(rating) || rating < 1 || rating > 5)
      errors.push({ field: 'rating', message: 'Rating must be a number between 1 and 5.' });

    if (errors.length > 0) {
      return res.status(422).json({ success: false, message: 'Validation failed.', errors });
    }

    // Basic spam throttle: max 3 submissions per IP per hour
    const ipHash     = hashIp(req.ip || 'unknown');
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
    const recentCount = await Feedback.countDocuments({
      ipHash,
      createdAt: { $gte: oneHourAgo },
    });

    if (recentCount >= 3) {
      return res.status(429).json({
        success: false,
        message: 'You have submitted too many reviews recently. Please wait a while.',
      });
    }

    const feedback = await Feedback.create({
      userId:     req.user ? req.user._id : null,
      username:   req.user ? req.user.name : username.trim(),
      message:    message.trim(),
      rating:     Number(rating),
      artifactId: artifactId || null,
      ipHash,
    });

    return res.status(201).json({
      success: true,
      message: 'Thank you for your feedback!',
      feedback,
    });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Update own feedback (message or rating only)
// @route   PUT /api/feedback/:id
// @access  Private (owner only)
// ─────────────────────────────────────────────────────────────────────────────
const updateFeedback = async (req, res, next) => {
  try {
    const feedback = await Feedback.findById(req.params.id);

    if (!feedback) {
      return res.status(404).json({ success: false, message: 'Feedback not found.' });
    }

    // Only the original submitter (if logged in) or an admin can edit
    const isOwner = feedback.userId && feedback.userId.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to edit this feedback.',
      });
    }

    const { message, rating } = req.body;

    if (message !== undefined) feedback.message = message.trim();
    if (rating  !== undefined) {
      if (isNaN(rating) || rating < 1 || rating > 5) {
        return res.status(422).json({ success: false, message: 'Rating must be between 1 and 5.' });
      }
      feedback.rating = Number(rating);
    }

    await feedback.save();

    return res.status(200).json({ success: true, message: 'Feedback updated.', feedback });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Delete own feedback (or admin deletes any)
// @route   DELETE /api/feedback/:id
// @access  Private
// ─────────────────────────────────────────────────────────────────────────────
const deleteFeedback = async (req, res, next) => {
  try {
    const feedback = await Feedback.findById(req.params.id);

    if (!feedback) {
      return res.status(404).json({ success: false, message: 'Feedback not found.' });
    }

    const isOwner = feedback.userId && feedback.userId.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to delete this feedback.',
      });
    }

    await feedback.deleteOne();

    return res.status(200).json({ success: true, message: 'Feedback deleted.' });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    [ADMIN] Get ALL feedback including flagged / unapproved
// @route   GET /api/feedback/admin/all
// @access  Private / Admin
// ─────────────────────────────────────────────────────────────────────────────
const getAllFeedbackAdmin = async (req, res, next) => {
  try {
    const page  = Math.max(parseInt(req.query.page)  || 1, 1);
    const limit = Math.min(parseInt(req.query.limit) || 20, 100);
    const skip  = (page - 1) * limit;

    const filter = {};
    if (req.query.isApproved !== undefined) filter.isApproved = req.query.isApproved === 'true';
    if (req.query.isFlagged  !== undefined) filter.isFlagged  = req.query.isFlagged  === 'true';

    const [feedbackList, total] = await Promise.all([
      Feedback.find(filter)
        .select('+ipHash') // include ipHash for admin review
        .populate('userId', 'name email')
        .populate('artifactId', 'title')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Feedback.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      total,
      page,
      pages: Math.ceil(total / limit),
      feedback: feedbackList,
    });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    [ADMIN] Moderate feedback — approve or flag
// @route   PATCH /api/feedback/:id/moderate
// @access  Private / Admin
// ─────────────────────────────────────────────────────────────────────────────
const moderateFeedback = async (req, res, next) => {
  try {
    const { isApproved, isFlagged } = req.body;

    const feedback = await Feedback.findById(req.params.id);
    if (!feedback) {
      return res.status(404).json({ success: false, message: 'Feedback not found.' });
    }

    if (typeof isApproved === 'boolean') feedback.isApproved = isApproved;
    if (typeof isFlagged  === 'boolean') feedback.isFlagged  = isFlagged;

    await feedback.save();

    return res.status(200).json({ success: true, message: 'Feedback moderated.', feedback });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getFeedback,
  getFeedbackById,
  createFeedback,
  updateFeedback,
  deleteFeedback,
  getAllFeedbackAdmin,
  moderateFeedback,
};
