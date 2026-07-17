// server.js — Egypt Digital Museum API entry point

require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');

const connectDB = require('./config/db');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

// ── Route imports ──────────────────────────────────────────────────────────────
const authRoutes         = require('./routes/authRoutes');
const artifactRoutes     = require('./routes/artifactRoutes');
const announcementRoutes = require('./routes/announcementRoutes');
const feedbackRoutes     = require('./routes/feedbackRoutes');
const aiRoutes           = require('./routes/aiRoutes');

// ── Connect to MongoDB ─────────────────────────────────────────────────────────
connectDB();

const app = express();

// ── Security headers ───────────────────────────────────────────────────────────
app.use(helmet());

// ── CORS ───────────────────────────────────────────────────────────────────────
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:3000',
    credentials: true, // allow HttpOnly cookies
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// ── Global rate limiter ────────────────────────────────────────────────────────
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many requests — please try again later.' },
});
app.use(globalLimiter);

// Stricter limiter specifically for auth routes
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: { success: false, message: 'Too many authentication attempts — please wait 15 minutes.' },
});

// ── Body parsers ───────────────────────────────────────────────────────────────
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true, limit: '2mb' }));
app.use(cookieParser());

// ── HTTP request logger (dev only) ────────────────────────────────────────────
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// ── Health check ──────────────────────────────────────────────────────────────
app.get('/api/health', (_req, res) => {
  res.json({
    success: true,
    message: '⚱️  Egypt Digital Museum API is operational.',
    timestamp: new Date().toISOString(),
    env: process.env.NODE_ENV,
  });
});

// ── Mount routers ──────────────────────────────────────────────────────────────
app.use('/api/auth',          authLimiter, authRoutes);
app.use('/api/artifacts',     artifactRoutes);
app.use('/api/announcements', announcementRoutes);
app.use('/api/feedback',      feedbackRoutes);
app.use('/api/ai',            aiRoutes);

// ── 404 & error handlers ──────────────────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

// ── Start server ──────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n⚱️  Egypt Museum API running in ${process.env.NODE_ENV} mode on port ${PORT}\n`);
});
