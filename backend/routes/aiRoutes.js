// routes/aiRoutes.js

const express     = require('express');
const router      = express.Router();
const rateLimit   = require('express-rate-limit');

const { chat, getAIStatus } = require('../controllers/aiController');

// Dedicated AI rate limiter — stricter than global to protect API costs
const aiLimiter = rateLimit({
  windowMs: 60 * 1000,  // 1 minute window
  max:      15,          // 15 messages per minute per IP
  standardHeaders: true,
  legacyHeaders:   false,
  message: {
    success: false,
    message: 'The Digital Guide needs a moment to rest. Please wait before sending more messages.',
  },
});

router.get('/status', getAIStatus);
router.post('/chat',  aiLimiter, chat);

module.exports = router;
