require('dotenv').config();
const fetch = require('node-fetch') || globalThis.fetch;

async function testOxlo() {
  const url = 'https://api.oxlo.ai/v1/models';
  const apiKey = process.env.OXLO_API_KEY;
  if (!apiKey) {
    throw new Error('OXLO_API_KEY environment variable is not set.');
  }

  try {
    const res = await fetch(url, {
      headers: {
        'Authorization': `Bearer ${apiKey}`
      }
    });
    
    const data = await res.json();
    if(data.data) {
       data.data.forEach(m => console.log(m.id, 'category:', m.category));
    } else {
       console.log('No data array', data);
    }
  } catch (err) {
    console.error('Error:', err.message);
  }
}

testOxlo();
