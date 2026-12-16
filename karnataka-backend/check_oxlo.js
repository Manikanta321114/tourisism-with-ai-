require('dotenv').config();
const fetch = require('node-fetch') || globalThis.fetch;

async function checkModels() {
  const url = 'https://api.oxlo.ai/v1/models';
  const apiKey = process.env.OXLO_API_KEY;
  if (!apiKey) {
    throw new Error('OXLO_API_KEY environment variable is not set.');
  }
  
  try {
    const res = await fetch(url, {
      headers: { 'Authorization': `Bearer ${apiKey}` }
    });
    
    console.log('Status:', res.status);
    const data = await res.json();
    console.log('Data:', JSON.stringify(data, null, 2));
  } catch (err) {
    console.error('Error:', err.message);
  }
}

checkModels();
