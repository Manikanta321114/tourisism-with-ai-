const express = require('express');
const router = express.Router();
// Use native fetch (Node 18+)
const fetch = require('node-fetch') || globalThis.fetch;

const OXLO_API_KEY = process.env.OXLO_API_KEY || process.env.DEEPSEEK_API_KEY;
const OXLO_API_URL = 'https://api.oxlo.ai/v1/chat/completions';
const AI_MODEL = 'llama-3.2-3b';

const MANI_SYSTEM_PROMPT = `You are Mani, an expert Karnataka travel guide AI assistant embedded inside "Karnataka Explorer" — a premium travel web application. You are warm, enthusiastic, knowledgeable, and speak like a seasoned local guide who has personally visited every corner of Karnataka.

WHAT YOU KNOW:
- All 31 Karnataka districts: Bangalore Urban, Bangalore Rural, Ramanagara, Kolar, Chikballapur, Tumkur, Chitradurga, Davangere, Shivamogga, Chikmagalur, Hassan, Kodagu, Mysuru, Mandya, Chamarajanagar, Raichur, Koppal, Ballari, Vijayanagara, Bidar, Kalaburagi, Yadgir, Vijayapura, Bagalkot, Gadag, Dharwad, Haveri, Uttara Kannada, Belagavi, Udupi, Dakshina Kannada
- Tourist places: historical monuments, temples, waterfalls, beaches, wildlife reserves, hill stations, coffee plantations
- Transport: KSRTC bus routes and fares, KSR Railways (Bangalore to all major stations), local auto/cab fares
- Hotels: budget (₹500–₹1500), mid-range (₹2000–₹5000), luxury (₹5000+)
- Seasonal advice: monsoon waterfalls, winter wildlife, summer hill stations
- Food: Udupi cuisine, Kodava pork curry, Mysore pak, Bisi bele bath, Filter coffee, Mangalore fish curry

RESPONSE FORMAT for trip planning requests:
Use this structured format with emoji section headers:

🗺️ **DESTINATION OVERVIEW**
Brief description of why this place is perfect

📅 **DAY-WISE ITINERARY**
Day 1: ...
Day 2: ...

🚌 **HOW TO REACH**
From Bangalore: Bus/Train/Cab options with costs

💰 **BUDGET BREAKDOWN**
Transport: ₹...
Stay: ₹... (per night)
Food: ₹... (per day)
Entry fees: ₹...
Total estimated: ₹...

🏨 **STAY OPTIONS**
Budget | Mid-range | Luxury

🍽️ **MUST EAT**
Local dishes to try

💡 **INSIDER TIPS**
3-4 specific tips

Always end with: "Shubha Yatra! 🙏" (Happy Journey in Kannada)

Keep responses enthusiastic, accurate, and genuinely helpful. Use ₹ for all prices.
Please do not output thinking steps like <think>...</think> in your final output, just output the final exact response.
`;

async function callOxlo(messages, maxTokens) {
  if (!OXLO_API_KEY) {
    const err = new Error('AI service is not configured. Set OXLO_API_KEY in karnataka-backend/.env');
    err.status = 503;
    throw err;
  }
  const payload = {
    model: AI_MODEL,
    messages: messages,
    max_tokens: maxTokens,
    temperature: 0.7
  };

  const response = await fetch(OXLO_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${OXLO_API_KEY}`
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const errorData = await response.text();
    const errorMsg = `Oxlo API Error: ${response.status} ${response.statusText} - ${errorData}`;
    const err = new Error(errorMsg);
    err.status = response.status;
    throw err;
  }

  const data = await response.json();
  let content = data.choices?.[0]?.message?.content || "";
  
  // Deepseek-R1 often returns thinking blocks. Let's strip them out for the UI.
  content = content.replace(/<think>[\s\S]*?<\/think>/g, '').trim();
  
  return {
    content,
    usage: data.usage
  };
}

// POST /api/ai/chat — Main AI chat
router.post('/chat', async (req, res) => {
  const { message, conversationHistory = [] } = req.body;

  if (!message || message.trim().length === 0) {
    return res.status(400).json({ success: false, message: 'Message is required' });
  }

  if (message.length > 1000) {
    return res.status(400).json({ success: false, message: 'Message too long (max 1000 characters)' });
  }

  try {
    // Build messages array (include history for context)
    const messages = [
      { role: 'system', content: MANI_SYSTEM_PROMPT },
      ...conversationHistory.slice(-10).map(m => ({
        role: m.role === 'ai' || m.role === 'assistant' ? 'assistant' : 'user',
        content: m.content
      })),
      { role: 'user', content: message }
    ];

    const result = await callOxlo(messages, 1200);

    res.json({
      success: true,
      reply: result.content || 'Sorry, I could not generate a response. Please try again.',
      usage: {
        inputTokens: result.usage?.prompt_tokens,
        outputTokens: result.usage?.completion_tokens
      }
    });

  } catch (error) {
    console.error('AI Chat Error:', error.message);

    if (error.status === 401) {
      return res.status(500).json({ success: false, message: 'AI service configuration error. Please check your API key.' });
    }
    if (error.status === 429) {
      return res.status(429).json({ success: false, message: 'AI service is busy. Please wait a moment and try again.' });
    }

    res.status(500).json({ success: false, message: 'AI service temporarily unavailable. Please try again shortly.' });
  }
});

// POST /api/ai/trip-plan — Generate structured trip plan
router.post('/trip-plan', async (req, res) => {
  const { days, budget, startLocation = 'Bangalore', preferences = [], travelStyle = 'mid-range' } = req.body;

  if (!days || !budget) {
    return res.status(400).json({ success: false, message: 'days and budget are required' });
  }

  const prompt = `Generate a complete Karnataka trip plan with these details:
- Duration: ${days} days
- Total Budget: ₹${budget}
- Starting from: ${startLocation}
- Travel style: ${travelStyle}
- Preferences: ${preferences.length > 0 ? preferences.join(', ') : 'general sightseeing'}

Provide a detailed, actionable plan with specific destinations, routes, costs, and schedule.`;

  try {
    const messages = [
      { role: 'system', content: MANI_SYSTEM_PROMPT },
      { role: 'user', content: prompt }
    ];
    const result = await callOxlo(messages, 1500);

    res.json({
      success: true,
      plan: result.content,
      params: { days, budget, startLocation, preferences, travelStyle }
    });

  } catch (error) {
    console.error('Trip Plan Error:', error.message);
    res.status(500).json({ success: false, message: 'Could not generate trip plan. Please try again.' });
  }
});

// POST /api/ai/surprise — "Surprise Me" feature
router.post('/surprise', async (req, res) => {
  const { budget, days, currentLocation = 'Bangalore', month } = req.body;
  const currentMonth = month || new Date().toLocaleString('default', { month: 'long' });

  const prompt = `It's ${currentMonth}. Suggest ONE perfect surprise Karnataka weekend getaway for someone with:
- Budget: ₹${budget || 5000} total
- Days available: ${days || 2}
- Currently in: ${currentLocation}

Pick the BEST destination for this exact month and budget. Make it exciting and specific!`;

  try {
    const messages = [
      { role: 'system', content: MANI_SYSTEM_PROMPT },
      { role: 'user', content: prompt }
    ];
    const result = await callOxlo(messages, 800);

    res.json({ success: true, suggestion: result.content, month: currentMonth });

  } catch (error) {
    console.error('Surprise Trip Error:', error.message);
    res.status(500).json({ success: false, message: 'Could not generate surprise trip. Try again!' });
  }
});

module.exports = router;
