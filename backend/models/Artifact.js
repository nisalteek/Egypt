// models/Artifact.js

const mongoose = require('mongoose');

const dynamicCoordinatesSchema = new mongoose.Schema(
  {
    x: { type: Number, default: 0 },
    y: { type: Number, default: 0 },
    z: { type: Number, default: 0 },
  },
  { _id: false }
);

const artifactSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Artifact title is required.'],
      trim: true,
      maxlength: [120, 'Title cannot exceed 120 characters.'],
    },

    era: {
      type: String,
      required: [true, 'Historical era is required.'],
      trim: true,
      // e.g. "Old Kingdom", "New Kingdom", "Ptolemaic Period"
      maxlength: [80, 'Era name cannot exceed 80 characters.'],
    },

    yearApprox: {
      // Approximate year — negative integers represent BCE
      type: Number,
      required: [true, 'Approximate year is required (use negative for BCE).'],
    },

    description: {
      type: String,
      required: [true, 'Description is required.'],
      trim: true,
      maxlength: [4000, 'Description cannot exceed 4000 characters.'],
    },

    shortDescription: {
      type: String,
      trim: true,
      maxlength: [250, 'Short description cannot exceed 250 characters.'],
    },

    // URL to image, GLB/GLTF 3D model, or video
    mediumUrl: {
      type: String,
      required: [true, 'A media URL (image/3D model) is required.'],
      trim: true,
    },

    mediumType: {
      type: String,
      enum: {
        values: ['image', 'model3d', 'video'],
        message: 'mediumType must be "image", "model3d", or "video".',
      },
      default: 'image',
    },

    thumbnailUrl: {
      type: String,
      trim: true,
      default: '',
    },

    tags: {
      type: [String],
      default: [],
      validate: {
        validator: (arr) => arr.length <= 10,
        message: 'An artifact may have at most 10 tags.',
      },
    },

    // 3D position coordinates used by the Three.js timeline scene
    dynamicCoordinates: {
      type: dynamicCoordinatesSchema,
      default: () => ({ x: 0, y: 0, z: 0 }),
    },

    museum: {
      type: String,
      trim: true,
      default: 'Egypt Digital Museum',
    },

    isPublished: {
      type: Boolean,
      default: true,
    },

    viewCount: {
      type: Number,
      default: 0,
      min: 0,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// ── Text index for search ──────────────────────────────────────────────────────
artifactSchema.index({ title: 'text', description: 'text', tags: 'text' });
// ── Compound index for timeline queries ───────────────────────────────────────
artifactSchema.index({ yearApprox: 1, era: 1 });

const Artifact = mongoose.model('Artifact', artifactSchema);
module.exports = Artifact;
