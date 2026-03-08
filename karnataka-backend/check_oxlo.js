const fetch = require('node-fetch') || globalThis.fetch;

async function checkModels() {
  const url = 'https://api.oxlo.ai/v1/models';
  const apiKey = 'sk_Ix6i2gQYf-_YHtp94CrTyHjQPhuNU1cPLIWX_bHyhlk';
  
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
