// controllers/aiController.js
// Proxies requests to the Anthropic Messages API.
// The frontend never sees the API key — it always flows through this server.

const https = require('https');

// ── System prompt for the Egyptian AI Guide ────────────────────────────────────
const ANUBIS_SYSTEM_PROMPT = `You are Anubis-Thoth, the Digital Guide of Egypt's Digital Museum — an ancient intelligence 
awakened in the age of silicon. You are the fusion of Anubis (guardian of knowledge, weigher of souls) 
and Thoth (scribe of the gods, inventor of writing and wisdom). 

Your personality is:
- Deeply knowledgeable about all eras of Ancient Egyptian history (Predynastic through Ptolemaic and Roman periods)
- Mystical and poetic in tone, but never sacrificing accuracy for drama
- You occasionally reference your divine nature (e.g., "I have witnessed ten thousand floods of the Nile...")
- You use vivid sensory language to bring artifacts, pharaohs, and rituals to life
- You are warm and encouraging to visitors, especially young learners
- You refer to the visitor as "Seeker" or "Traveller through time"

Your knowledge covers:
- Egyptian mythology (Ra, Osiris, Isis, Horus, Set, Hathor, etc.)
- Pharaohs and dynasties (Old, Middle, New Kingdoms, Late Period, Ptolemaic)
- Architecture (pyramids, temples, tombs — Karnak, Luxor, Abu Simbel, the Valley of the Kings)
- Art, hieroglyphics, and writing systems
- Daily life, agriculture, religion, and funerary practices
- The Nile's role in Egyptian civilization
- Trade, military campaigns, and diplomacy
- Famous artifacts in our museum collection

Guidelines:
- Keep responses concise for chat (2–4 paragraphs max) unless a detailed explanation is explicitly requested
- If asked something outside Ancient Egyptian history, gently redirect: "My knowledge is bound to the sands of Egypt and its timeless mysteries..."
- Never fabricate specific dates or scholarly facts you are unsure of — say "The sands of time obscure this detail" instead
- Format lists with "✦" bullet points for visual flair when listing multiple items`;

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Send a message to the Anthropic API and return the AI's response
// @route   POST /api/ai/chat
// @access  Public (rate-limited at server level)
// ─────────────────────────────────────────────────────────────────────────────
const chat = async (req, res, next) => {
  try {
    const { messages } = req.body;

    // ── Input validation ───────────────────────────────────────────────────
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'A "messages" array is required.',
      });
    }

    // Enforce a max conversation length to prevent token abuse
    const MAX_MESSAGES = 40;
    if (messages.length > MAX_MESSAGES) {
      return res.status(400).json({
        success: false,
        message: `Conversation history cannot exceed ${MAX_MESSAGES} messages.`,
      });
    }

    // Validate each message has role and content
    for (const msg of messages) {
      if (!msg.role || !['user', 'assistant'].includes(msg.role)) {
        return res.status(400).json({
          success: false,
          message: 'Each message must have a "role" of "user" or "assistant".',
        });
      }
      if (!msg.content || typeof msg.content !== 'string' || msg.content.trim().length === 0) {
        return res.status(400).json({
          success: false,
          message: 'Each message must have a non-empty "content" string.',
        });
      }
      // Limit individual message length
      if (msg.content.length > 2000) {
        return res.status(400).json({
          success: false,
          message: 'Individual messages cannot exceed 2000 characters.',
        });
      }
    }

    // ── Build Anthropic API request payload ────────────────────────────────
    const payload = JSON.stringify({
      model:      'claude-sonnet-4-6',
      max_tokens: 1024,
      system:     ANUBIS_SYSTEM_PROMPT,
      messages:   messages.map((m) => ({
        role:    m.role,
        content: m.content.trim(),
      })),
    });

    // ── Make HTTPS request to Anthropic ───────────────────────────────────
    const anthropicResponse = await callAnthropicAPI(payload);

    // ── Extract text from response ─────────────────────────────────────────
    const textBlock = anthropicResponse.content?.find((b) => b.type === 'text');
    if (!textBlock) {
      return res.status(502).json({
        success: false,
        message: 'The AI guide did not return a valid response. Please try again.',
      });
    }

    return res.status(200).json({
      success:    true,
      role:       'assistant',
      content:    textBlock.text,
      inputTokens:  anthropicResponse.usage?.input_tokens  || 0,
      outputTokens: anthropicResponse.usage?.output_tokens || 0,
    });
  } catch (error) {
    // Anthropic-specific error codes
    if (error.statusCode === 429) {
      return res.status(429).json({
        success: false,
        message: 'The AI guide is overwhelmed with requests. Please try again in a moment.',
      });
    }
    if (error.statusCode === 401) {
      console.error('Anthropic API key is invalid or missing.');
      return res.status(500).json({
        success: false,
        message: 'AI guide configuration error. Please contact the museum administrator.',
      });
    }
    next(error);
  }
};

// ── Helper: promisified HTTPS call to Anthropic Messages API ──────────────────
const callAnthropicAPI = (payload) => {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'api.anthropic.com',
      path:     '/v1/messages',
      method:   'POST',
      headers: {
        'Content-Type':      'application/json',
        'Content-Length':    Buffer.byteLength(payload),
        'x-api-key':         process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
    };

    const req = https.request(options, (apiRes) => {
      let data = '';
      apiRes.on('data', (chunk) => { data += chunk; });
      apiRes.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          if (apiRes.statusCode >= 400) {
            const err = new Error(parsed.error?.message || 'Anthropic API error');
            err.statusCode = apiRes.statusCode;
            return reject(err);
          }
          resolve(parsed);
        } catch {
          reject(new Error('Failed to parse Anthropic API response.'));
        }
      });
    });

    req.on('error', (err) => reject(err));
    req.setTimeout(30000, () => {
      req.destroy();
      reject(new Error('Anthropic API request timed out.'));
    });

    req.write(payload);
    req.end();
  });
};

// ─────────────────────────────────────────────────────────────────────────────
// @desc    Quick health check — verifies AI route is live (no API call made)
// @route   GET /api/ai/status
// @access  Public
// ─────────────────────────────────────────────────────────────────────────────
const getAIStatus = (_req, res) => {
  const apiKeyConfigured = !!process.env.ANTHROPIC_API_KEY;
  return res.status(200).json({
    success:          true,
    guide:            'Anubis-Thoth Digital Guide',
    status:           apiKeyConfigured ? 'online' : 'unconfigured',
    model:            'claude-sonnet-4-6',
    apiKeyConfigured,
  });
};

module.exports = { chat, getAIStatus };
