// controllers/announcementController.js

const Announcement = require('../models/Announcement');

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Get all published announcements (paginated, filterable)
// @route   GET /api/announcements
// @access  Public
// ─────────────────────────────────────────────────────────────────────────────
const getAnnouncements = async (req, res, next) => {
  try {
    const page  = Math.max(parseInt(req.query.page)  || 1, 1);
    const limit = Math.min(parseInt(req.query.limit) || 10, 50);
    const skip  = (page - 1) * limit;

    const filter = { isPublished: true };

    if (req.query.priority) filter.priority = req.query.priority;
    if (req.query.category) filter.category = req.query.category;

    // Date range filters
    if (req.query.from || req.query.to) {
      filter.date = {};
      if (req.query.from) filter.date.$gte = new Date(req.query.from);
      if (req.query.to)   filter.date.$lte = new Date(req.query.to);
    }

    const [announcements, total] = await Promise.all([
      Announcement.find(filter)
        .populate('createdBy', 'name')
        .sort({ priority: -1, date: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Announcement.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      total,
      page,
      pages: Math.ceil(total / limit),
      announcements,
    });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Get single announcement by ID
// @route   GET /api/announcements/:id
// @access  Public
// ─────────────────────────────────────────────────────────────────────────────
const getAnnouncementById = async (req, res, next) => {
  try {
    const announcement = await Announcement.findById(req.params.id)
      .populate('createdBy', 'name');

    if (!announcement) {
      return res.status(404).json({ success: false, message: 'Announcement not found.' });
    }

    if (!announcement.isPublished && (!req.user || req.user.role !== 'admin')) {
      return res.status(404).json({ success: false, message: 'Announcement not found.' });
    }

    return res.status(200).json({ success: true, announcement });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    [ADMIN] Get ALL announcements including unpublished
// @route   GET /api/announcements/admin/all
// @access  Private / Admin
// ─────────────────────────────────────────────────────────────────────────────
const getAllAnnouncementsAdmin = async (req, res, next) => {
  try {
    const page  = Math.max(parseInt(req.query.page)  || 1, 1);
    const limit = Math.min(parseInt(req.query.limit) || 20, 100);
    const skip  = (page - 1) * limit;

    const [announcements, total] = await Promise.all([
      Announcement.find({})
        .populate('createdBy', 'name email')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Announcement.countDocuments({}),
    ]);

    return res.status(200).json({
      success: true,
      total,
      page,
      pages: Math.ceil(total / limit),
      announcements,
    });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    [ADMIN] Create a new announcement
// @route   POST /api/announcements
// @access  Private / Admin
// ─────────────────────────────────────────────────────────────────────────────
const createAnnouncement = async (req, res, next) => {
  try {
    const { title, body, date, priority, category, imageUrl, externalLink, isPublished } = req.body;

    const announcement = await Announcement.create({
      title,
      body,
      date:         date || new Date(),
      priority,
      category,
      imageUrl,
      externalLink,
      isPublished:  isPublished !== undefined ? isPublished : true,
      createdBy:    req.user._id,
    });

    return res.status(201).json({
      success: true,
      message: 'Announcement created successfully.',
      announcement,
    });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    [ADMIN] Update an announcement
// @route   PUT /api/announcements/:id
// @access  Private / Admin
// ─────────────────────────────────────────────────────────────────────────────
const updateAnnouncement = async (req, res, next) => {
  try {
    const allowedFields = [
      'title', 'body', 'date', 'priority', 'category',
      'imageUrl', 'externalLink', 'isPublished',
    ];

    const updateData = {};
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) updateData[field] = req.body[field];
    });

    const announcement = await Announcement.findByIdAndUpdate(
      req.params.id,
      { $set: updateData },
      { new: true, runValidators: true }
    );

    if (!announcement) {
      return res.status(404).json({ success: false, message: 'Announcement not found.' });
    }

    return res.status(200).json({ success: true, message: 'Announcement updated.', announcement });
  } catch (error) {
    next(error);
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    [ADMIN] Delete an announcement
// @route   DELETE /api/announcements/:id
// @access  Private / Admin
// ─────────────────────────────────────────────────────────────────────────────
const deleteAnnouncement = async (req, res, next) => {
  try {
    const announcement = await Announcement.findByIdAndDelete(req.params.id);

    if (!announcement) {
      return res.status(404).json({ success: false, message: 'Announcement not found.' });
    }

    return res.status(200).json({ success: true, message: 'Announcement deleted successfully.' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAnnouncements,
  getAnnouncementById,
  getAllAnnouncementsAdmin,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
};
