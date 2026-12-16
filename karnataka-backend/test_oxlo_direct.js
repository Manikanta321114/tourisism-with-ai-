require('dotenv').config();
const fetch = require('node-fetch') || globalThis.fetch;

async function testOxlo() {
  const url = 'https://api.oxlo.ai/v1/chat/completions';
  const apiKey = process.env.OXLO_API_KEY;
  if (!apiKey) {
    throw new Error('OXLO_API_KEY environment variable is not set.');
  }
  
  const payload = {
    model: 'deepseek-r1-8b',
    messages: [
      { role: 'system', content: 'You are a helpful assistant.' },
      { role: 'user', content: 'Say hello!' }
    ]
  };

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify(payload)
    });
    
    console.log('Status:', res.status);
    const text = await res.text();
    console.log('Data:', text);
  } catch (err) {
    console.error('Error:', err.message);
  }
}

testOxlo();
