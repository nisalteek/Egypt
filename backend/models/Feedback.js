// models/Feedback.js

const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema(
  {
    // Allow anonymous feedback OR link to a registered user
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },

    username: {
      type: String,
      required: [true, 'A display name is required.'],
      trim: true,
      maxlength: [60, 'Username cannot exceed 60 characters.'],
    },

    message: {
      type: String,
      required: [true, 'Feedback message is required.'],
      trim: true,
      minlength: [10, 'Message must be at least 10 characters.'],
      maxlength: [1000, 'Message cannot exceed 1000 characters.'],
    },

    rating: {
      type: Number,
      required: [true, 'Rating is required.'],
      min: [1, 'Rating must be at least 1.'],
      max: [5, 'Rating cannot exceed 5.'],
    },

    // Optional: which artifact this feedback targets (null = general site feedback)
    artifactId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Artifact',
      default: null,
    },

    isApproved: {
      type: Boolean,
      default: true, // auto-approve; admins can moderate via PATCH
    },

    isFlagged: {
      type: Boolean,
      default: false,
    },

    // Store IP hash for basic spam prevention (never store raw IP)
    ipHash: {
      type: String,
      select: false,
    },
  },
  {
    timestamps: true,
  }
);

feedbackSchema.index({ createdAt: -1 });
feedbackSchema.index({ userId: 1 });
feedbackSchema.index({ artifactId: 1 });
feedbackSchema.index({ isApproved: 1, isFlagged: 1 });

const Feedback = mongoose.model('Feedback', feedbackSchema);
module.exports = Feedback;
