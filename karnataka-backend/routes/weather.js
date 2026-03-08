const express = require('express');
const router = express.Router();
const axios = require('axios');
const NodeCache = require('node-cache');
const cache = new NodeCache({ stdTTL: 1800 }); // 30 min cache

// Seasonal data for Karnataka destinations
const seasonalGuide = {
  january:  { label: 'Peak Season', rating: 5, tip: 'Perfect weather across Karnataka. Ideal for all destinations.', avoid: [] },
  february: { label: 'Peak Season', rating: 5, tip: 'Great for wildlife safaris and heritage sites. Comfortable temperature.', avoid: [] },
  march:    { label: 'Good Season', rating: 4, tip: 'Slightly warm but excellent for coastal destinations.', avoid: ['Ballari', 'Raichur'] },
  april:    { label: 'Hot Season', rating: 2, tip: 'Very hot in north Karnataka. Hill stations are your best bet.', avoid: ['Hampi', 'Bagalkot'] },
  may:      { label: 'Hot Season', rating: 2, tip: 'Plan only hill stations — Kodagu, Chikmagalur, Shivamogga highlands.', avoid: [] },
  june:     { label: 'Monsoon Begins', rating: 3, tip: 'Waterfalls start filling up. Coorg and Chikmagalur are lush and beautiful.', avoid: ['Beaches', 'Desert'] },
  july:     { label: 'Monsoon Peak', rating: 4, tip: 'Waterfalls at peak — Jog Falls, Abbey Falls are spectacular. Coastal roads risky.', avoid: ['Coastal Karnataka', 'Hampi'] },
  august:   { label: 'Monsoon Peak', rating: 4, tip: 'Lush green everywhere. Waterfalls roaring. Avoid coastal areas.', avoid: ['Coastal Karnataka'] },
  september:{ label: 'Late Monsoon', rating: 3, tip: 'Monsoon retreating. Good for wildlife safaris as animals come out.', avoid: [] },
  october:  { label: 'Excellent Season', rating: 5, tip: 'Best month overall. Post-monsoon greenery, cool weather, all destinations open.', avoid: [] },
  november: { label: 'Peak Season', rating: 5, tip: 'Mysuru Dasara aftermath is peaceful. Excellent wildlife and waterfalls.', avoid: [] },
  december: { label: 'Peak Season', rating: 5, tip: 'Perfect weather. Busy but wonderful. Book hotels in advance for Mysuru/Coorg.', avoid: [] },
};

// GET /api/weather/seasonal — Get seasonal advice
router.get('/seasonal', (req, res) => {
  const monthParam = req.query.month?.toLowerCase();
  const monthNames = Object.keys(seasonalGuide);
  const currentMonthIndex = new Date().getMonth();
  const currentMonth = monthNames[currentMonthIndex];

  const targetMonth = monthParam || currentMonth;

  if (!seasonalGuide[targetMonth]) {
    return res.status(400).json({
      success: false,
      message: `Invalid month. Use: ${monthNames.join(', ')}`
    });
  }

  res.json({
    success: true,
    month: targetMonth,
    current: targetMonth === currentMonth,
    data: seasonalGuide[targetMonth],
    allMonths: seasonalGuide
  });
});

// GET /api/weather/live?city=Mysuru — Live weather via OpenWeather
router.get('/live', async (req, res) => {
  const { city = 'Bangalore' } = req.query;
  const cacheKey = `weather_${city.toLowerCase()}`;
  const cached = cache.get(cacheKey);
  if (cached) return res.json(cached);

  if (!process.env.OPENWEATHER_API_KEY || process.env.OPENWEATHER_API_KEY === 'your_openweather_api_key_here') {
    // Return mock data if no API key
    const mockData = {
      success: true,
      city,
      mock: true,
      data: {
        temperature: 24,
        feelsLike: 26,
        humidity: 65,
        description: 'Partly cloudy',
        icon: '02d',
        windSpeed: 12,
        visibility: 10,
        advice: 'Good day for outdoor activities!'
      }
    };
    return res.json(mockData);
  }

  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city},IN&units=metric&appid=${process.env.OPENWEATHER_API_KEY}`
    );

    const weather = response.data;
    const result = {
      success: true,
      city,
      data: {
        temperature: Math.round(weather.main.temp),
        feelsLike: Math.round(weather.main.feels_like),
        humidity: weather.main.humidity,
        description: weather.weather[0].description,
        icon: weather.weather[0].icon,
        windSpeed: weather.wind.speed,
        visibility: weather.visibility / 1000,
        advice: getWeatherAdvice(weather.main.temp, weather.weather[0].main)
      }
    };

    cache.set(cacheKey, result);
    res.json(result);

  } catch (error) {
    res.status(500).json({ success: false, message: 'Could not fetch weather data', city });
  }
});

function getWeatherAdvice(temp, condition) {
  if (condition === 'Rain' || condition === 'Thunderstorm') return 'Carry umbrella. Good day for indoor attractions.';
  if (temp > 35) return 'Very hot! Travel early morning or evening. Carry water.';
  if (temp > 28) return 'Warm day. Good for exploring with sun protection.';
  if (temp < 15) return 'Cool weather. Ideal for trekking and outdoor activities!';
  return 'Perfect weather for sightseeing and outdoor activities!';
}

module.exports = router;
