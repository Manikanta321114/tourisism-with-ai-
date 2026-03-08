# 🌿 Karnataka Explorer — Full Stack Travel App

A premium travel web application for Karnataka, India with AI trip planning, interactive district map, and real destination data.

---

## 📁 Project Structure

```
karnataka-backend/
├── server.js              ← Main Express server
├── package.json           ← Dependencies
├── .env.example           ← Copy to .env and fill keys
├── routes/
│   ├── districts.js       ← District + destination API
│   ├── ai.js              ← AI chat (Anthropic Claude)
│   ├── weather.js         ← Weather + seasonal data
│   └── reviews.js         ← User reviews system
├── data/
│   └── districts.js       ← Karnataka destinations data
└── public/
    └── index.html         ← Complete frontend (served by Express)
```

---

## ⚡ Quick Start (Local Development)

### Step 1: Install dependencies
```bash
cd karnataka-backend
npm install
```

### Step 2: Set up environment variables
```bash
cp .env.example .env
# Edit .env and add your API keys (see API Keys section below)
```

### Step 3: Run the server
```bash
npm run dev    # Development (auto-restarts on changes)
# OR
npm start      # Production
```

### Step 4: Open the app
Visit: **http://localhost:3000**

API Docs: **http://localhost:3000/api**
Health: **http://localhost:3000/api/health**

---

## 🔑 API Keys Required

### 1. Anthropic API (AI Chat — REQUIRED)
- Go to: https://console.anthropic.com
- Create account → Get API key
- Add to .env: `ANTHROPIC_API_KEY=sk-ant-...`
- **Cost**: ~$0.003 per trip plan (very cheap)

### 2. OpenWeather API (Weather — Optional)
- Go to: https://openweathermap.org/api
- Free tier: 1000 calls/day
- Add to .env: `OPENWEATHER_API_KEY=...`
- Without this key: app shows mock weather data (still works!)

### 3. Google Maps API (Future — Optional for now)
- Go to: https://console.cloud.google.com
- Enable: Maps JavaScript API, Places API, Directions API
- Add to .env: `GOOGLE_MAPS_API_KEY=...`

### 4. YouTube Data API (Future — Optional for now)
- Videos are currently embedded directly (no API key needed)
- For dynamic video search, add: `YOUTUBE_API_KEY=...`

---

## 🌐 Deployment Options

### Option A: Railway.app (Recommended — Free tier available)
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login and deploy
railway login
railway init
railway up

# Set environment variables in Railway dashboard
# Add all your API keys there
```

### Option B: Render.com (Free tier)
1. Push code to GitHub
2. Go to render.com → New Web Service
3. Connect your GitHub repo
4. Build command: `npm install`
5. Start command: `npm start`
6. Add environment variables in Render dashboard

### Option C: Vercel (Serverless — needs adaptation)
```bash
npm install -g vercel
vercel
```

### Option D: Heroku
```bash
heroku create karnataka-explorer
git push heroku main
heroku config:set ANTHROPIC_API_KEY=your_key_here
```

### After Deploying:
Update the `API_BASE` in `public/index.html`:
```javascript
// Line in the <script> tag:
const API_BASE = 'https://your-app.railway.app'; // Your deployed URL
```

---

## 📡 API Endpoints

### Districts
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/districts` | All 31 districts summary |
| GET | `/api/districts/:id` | Full district with destinations |
| GET | `/api/districts/:id/destinations` | Filter: `?category=&tag=&minRating=` |
| GET | `/api/districts/:id/destinations/:destId` | Single destination |
| GET | `/api/districts/search/query?q=waterfall` | Search all destinations |

### AI
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/ai/chat` | Chat with Mani AI |
| POST | `/api/ai/trip-plan` | Generate structured trip plan |
| POST | `/api/ai/surprise` | "Surprise Me" feature |

### Weather
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/weather/seasonal?month=october` | Seasonal travel advice |
| GET | `/api/weather/live?city=Mysuru` | Live weather |

### Reviews
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/reviews/:destinationId` | Get reviews |
| POST | `/api/reviews` | Submit review |
| POST | `/api/reviews/:id/helpful` | Mark helpful |

---

## 🔮 Next Steps / Future Features

- [ ] Connect Google Maps API for live directions
- [ ] Add all 31 districts with full destination data
- [ ] PostgreSQL database for persistent reviews
- [ ] User authentication (JWT)
- [ ] Trip saving & sharing feature
- [ ] KSRTC live bus timetable integration
- [ ] PWA with offline support
- [ ] Admin panel to add/edit destinations

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Vanilla HTML/CSS/JS (no framework needed) |
| Backend | Node.js + Express |
| AI | Anthropic Claude (claude-sonnet) |
| Caching | node-cache (in-memory) |
| Security | Helmet + CORS + Rate Limiting |
| Deployment | Railway / Render / Vercel |

---

## 📬 Test the API

```bash
# Health check
curl http://localhost:3000/api/health

# Get all districts
curl http://localhost:3000/api/districts

# Get Mysuru destinations
curl http://localhost:3000/api/districts/mysuru

# Test AI chat
curl -X POST http://localhost:3000/api/ai/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"Plan a 2 day trip from Bangalore to Coorg with ₹8000 budget"}'

# Get reviews
curl http://localhost:3000/api/reviews/mysore-palace

# Seasonal advice
curl http://localhost:3000/api/weather/seasonal?month=october
```

---

Built with ❤️ for Karnataka 🌿
