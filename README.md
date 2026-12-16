# Karnataka Explorer — Smart Tourism Guide & AI Trip Planner

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js"/>
  <img src="https://img.shields.io/badge/Express-4.18-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express"/>
  <img src="https://img.shields.io/badge/Leaflet-1.9-199900?style=for-the-badge&logo=leaflet&logoColor=white" alt="Leaflet"/>
  <img src="https://img.shields.io/badge/GeoJSON-31_Districts-0284C7?style=for-the-badge" alt="GeoJSON"/>
  <img src="https://img.shields.io/badge/Helmet-Rate_Limited-6366F1?style=for-the-badge" alt="Helmet Security"/>
</p>

<p align="center">
  <strong>Full-stack travel web application showcasing all 31 districts of Karnataka with an interactive GeoJSON/Leaflet map explorer, AI travel guide ("Mani"), seasonal weather insights, and destination reviews.</strong>
</p>

*(Note: Originally drafted in concept repo [`exploring-karnataka-with-ai`](https://github.com/Manikanta321114/exploring-karnataka-with-ai); this repository hosts the complete Express backend and interactive frontend implementation.)*

---

## ✨ Key Features

* **Interactive 31-District Explorer (`/api/districts`):** Structured dataset (`data/districts.js`) and interactive GeoJSON + Leaflet map UI across Karnataka districts, historical sites, hill stations, waterfalls, beaches, and wildlife reserves.
* **AI Trip Planner ("Mani") (`/api/ai`):** Express router calling LLM chat completion APIs (`process.env.OXLO_API_KEY`) to build structured day-wise itineraries, travel modes from Bengaluru, budget estimates, stay categories, and local culinary highlights.
* **Seasonal & Weather Advisor (`/api/weather`):** Monthly seasonal guide plus OpenWeather integration backed by 30-minute in-memory caching (`node-cache`).
* **Destination Reviews (`/api/reviews`):** API endpoints for reading and submitting destination feedback.
* **Production Middleware:** Configured with `helmet`, `compression`, `cors`, `morgan` logging, and two-tier rate limiting via `express-rate-limit` (`/api` general + `/api/ai` strict limit).

---

## 🛠️ Tech Stack

* **Backend (`karnataka-backend/`):** Node.js (>=18), Express 4, Axios, `node-cache`, `d3-geo`, `helmet`, `cors`, `express-rate-limit`, `dotenv`
* **Frontend (`karnataka-backend/public/`):** Vanilla HTML5 / CSS3 / JavaScript, Leaflet.js map layers, Karnataka GeoJSON boundaries
* **External APIs (Optional / Env-Configured):** Oxlo / LLM inference API (`OXLO_API_KEY`), Anthropic SDK, OpenWeather, Google Maps / Places / YouTube APIs

---

## 💻 Local Setup & Running

### 1. Clone the repository
```bash
git clone https://github.com/Manikanta321114/tourisism-with-ai-.git
cd tourisism-with-ai-/karnataka-backend
```

### 2. Install dependencies & configure `.env`
```bash
npm install
cp .env.example .env
# Add your API keys inside karnataka-backend/.env (never commit .env files or hardcode keys)
```

### 3. Run the application
```bash
npm run dev   # Development mode (nodemon)
# OR
npm start     # Standard Node execution
```

Open `http://localhost:3000` for the web application, or verify API configuration via `GET http://localhost:3000/api/health`.

---

## 📁 Project Structure

```text
tourisism-with-ai-/
├── .gitignore
├── README.md
└── karnataka-backend/
    ├── server.js            # Express entrypoint, Helmet security headers, rate limits & static serving
    ├── .env.example         # Environment variable template
    ├── data/districts.js    # 31-district destination catalog
    ├── routes/
    │   ├── districts.js     # District metadata & summary API
    │   ├── ai.js            # AI travel assistant endpoint (uses OXLO_API_KEY)
    │   ├── weather.js       # Seasonal travel data & OpenWeather proxy
    │   └── reviews.js       # Destination reviews endpoint
    ├── karnataka.geojson    # Map geometry data
    └── public/index.html    # Interactive Explorer frontend
```
