// =============================================
// Karnataka Explorer — Backend Server
// Node.js + Express API
// =============================================
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');
const rateLimit = require('express-rate-limit');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// ============ SECURITY & MIDDLEWARE ============
app.use(helmet({ contentSecurityPolicy: false })); // CSP off for embedded YouTube/images
app.use(compression());
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// CORS — allow your frontend origin
const allowedOrigins = [
  process.env.FRONTEND_URL,
  'http://localhost:5500',
  'http://127.0.0.1:5500',
  'http://localhost:3000',
  'http://localhost:5173', // Vite dev server
  'https://karnataka-explorer.vercel.app', // update with your deployed URL
].filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (mobile apps, Postman, curl)
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    callback(new Error(`CORS blocked for origin: ${origin}`));
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// ============ RATE LIMITING ============
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200,
  message: { success: false, message: 'Too many requests. Please try again in 15 minutes.' }
});

const aiLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 15,
  message: { success: false, message: 'AI rate limit reached. Please wait a moment.' }
});

app.use('/api', generalLimiter);
app.use('/api/ai', aiLimiter);

// ============ SERVE FRONTEND (Static Files) ============
// Place your karnataka-explorer.html in the /public folder
app.use(express.static(path.join(__dirname, 'public')));

// ============ API ROUTES ============
const districtsRouter = require('./routes/districts');
const aiRouter = require('./routes/ai');
const weatherRouter = require('./routes/weather');
const reviewsRouter = require('./routes/reviews');

app.use('/api/districts', districtsRouter);
app.use('/api/ai', aiRouter);
app.use('/api/weather', weatherRouter);
app.use('/api/reviews', reviewsRouter);

// ============ HEALTH CHECK ============
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    status: 'Karnataka Explorer API is running 🌿',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
    services: {
      anthropicAI: !!process.env.ANTHROPIC_API_KEY && process.env.ANTHROPIC_API_KEY !== 'your_anthropic_api_key_here',
      googleMaps: !!process.env.GOOGLE_MAPS_API_KEY && process.env.GOOGLE_MAPS_API_KEY !== 'your_google_maps_api_key_here',
      youtubeAPI: !!process.env.YOUTUBE_API_KEY && process.env.YOUTUBE_API_KEY !== 'your_youtube_api_key_here',
      openWeather: !!process.env.OPENWEATHER_API_KEY && process.env.OPENWEATHER_API_KEY !== 'your_openweather_api_key_here',
    }
  });
});

// ============ API DOCS (basic) ============
app.get('/api', (req, res) => {
  res.json({
    name: 'Karnataka Explorer API',
    version: '1.0.0',
    endpoints: {
      districts: {
        'GET /api/districts': 'Get all 31 districts summary',
        'GET /api/districts/:id': 'Get district with all destinations',
        'GET /api/districts/:id/destinations': 'List destinations (filter: category, tag, minRating)',
        'GET /api/districts/:id/destinations/:destId': 'Get single destination',
        'GET /api/districts/search/query?q=&region=&tag=': 'Search across all destinations',
      },
      ai: {
        'POST /api/ai/chat': 'Chat with Mani AI { message, conversationHistory[] }',
        'POST /api/ai/trip-plan': 'Generate trip plan { days, budget, startLocation, preferences, travelStyle }',
        'POST /api/ai/surprise': 'Surprise trip suggestion { budget, days, month }',
      },
      weather: {
        'GET /api/weather/seasonal?month=october': 'Seasonal travel advice for Karnataka',
        'GET /api/weather/live?city=Mysuru': 'Live weather for any Karnataka city',
      },
      reviews: {
        'GET /api/reviews/:destinationId': 'Get reviews (sortBy: date|rating|helpful)',
        'POST /api/reviews': 'Submit a review { destinationId, rating, comment, user }',
        'POST /api/reviews/:id/helpful': 'Mark review as helpful',
      }
    }
  });
});

// ============ SPA FALLBACK ============
// Serve index.html for all non-API routes (for React/SPA routing)
app.get('*', (req, res) => {
  const indexPath = path.join(__dirname, 'public', 'index.html');
  res.sendFile(indexPath, err => {
    if (err) res.status(404).json({ success: false, message: 'Not found' });
  });
});

// ============ ERROR HANDLER ============
app.use((err, req, res, next) => {
  console.error('Server Error:', err.message);
  res.status(err.status || 500).json({
    success: false,
    message: process.env.NODE_ENV === 'production' ? 'Internal server error' : err.message
  });
});

// ============ START ============
app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════╗
║    Karnataka Explorer API — Running! 🌿   ║
╠═══════════════════════════════════════════╣
║  URL:   http://localhost:${PORT}              ║
║  Docs:  http://localhost:${PORT}/api          ║
║  Mode:  ${process.env.NODE_ENV || 'development'}                      ║
╚═══════════════════════════════════════════╝
  `);
});

module.exports = app;
