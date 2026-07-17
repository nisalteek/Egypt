// models/Announcement.js

const mongoose = require('mongoose');

const announcementSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Announcement title is required.'],
      trim: true,
      maxlength: [160, 'Title cannot exceed 160 characters.'],
    },

    body: {
      type: String,
      required: [true, 'Announcement body is required.'],
      trim: true,
      maxlength: [5000, 'Body cannot exceed 5000 characters.'],
    },

    date: {
      type: Date,
      required: [true, 'Announcement date is required.'],
      default: Date.now,
    },

    // Priority controls display order and badge colour on the frontend
    priority: {
      type: String,
      enum: {
        values: ['low', 'medium', 'high', 'urgent'],
        message: 'Priority must be "low", "medium", "high", or "urgent".',
      },
      default: 'medium',
    },

    category: {
      type: String,
      enum: {
        values: ['event', 'news', 'ticketing', 'maintenance', 'general'],
        message: 'Invalid category.',
      },
      default: 'general',
    },

    imageUrl: {
      type: String,
      trim: true,
      default: '',
    },

    externalLink: {
      type: String,
      trim: true,
      default: '',
    },

    isPublished: {
      type: Boolean,
      default: true,
    },

    publishedAt: {
      type: Date,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  {
    timestamps: true,
  }
);

// Publish timestamp hook
announcementSchema.pre('save', function (next) {
  if (this.isPublished && !this.publishedAt) {
    this.publishedAt = new Date();
  }
  next();
});

announcementSchema.index({ date: -1 });
announcementSchema.index({ priority: 1, date: -1 });

const Announcement = mongoose.model('Announcement', announcementSchema);
module.exports = Announcement;
