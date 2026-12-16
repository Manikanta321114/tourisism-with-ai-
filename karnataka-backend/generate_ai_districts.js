require('dotenv').config();
const fs = require('fs');
const path = require('path');
const fetch = require('node-fetch') || globalThis.fetch;

// List of all 31 districts to generate data for
const districtsList = [
  { id: 'bangalore-urban', name: 'Bengaluru Urban' },
  { id: 'bangalore-rural', name: 'Bengaluru Rural' },
  { id: 'bagalkot', name: 'Bagalkot' },
  { id: 'ballari', name: 'Ballari' },
  { id: 'belagavi', name: 'Belagavi' },
  { id: 'bidar', name: 'Bidar' },
  { id: 'chamarajanagar', name: 'Chamarajanagar' },
  { id: 'chikballapur', name: 'Chikkaballapur' },
  { id: 'chikmagalur', name: 'Chikkamagaluru' },
  { id: 'chitradurga', name: 'Chitradurga' },
  { id: 'dakshina-kannada', name: 'Dakshina Kannada' },
  { id: 'davangere', name: 'Davanagere' },
  { id: 'dharwad', name: 'Dharwad' },
  { id: 'gadag', name: 'Gadag' },
  { id: 'hassan', name: 'Hassan' },
  { id: 'haveri', name: 'Haveri' },
  { id: 'kalaburagi', name: 'Kalaburagi' },
  { id: 'kodagu', name: 'Kodagu' },
  { id: 'kolar', name: 'Kolar' },
  { id: 'koppal', name: 'Koppal' },
  { id: 'mandya', name: 'Mandya' },
  { id: 'mysuru', name: 'Mysuru' },
  { id: 'raichur', name: 'Raichur' },
  { id: 'ramanagara', name: 'Ramanagara' },
  { id: 'shivamogga', name: 'Shivamogga' },
  { id: 'tumkur', name: 'Tumakuru' },
  { id: 'udupi', name: 'Udupi' },
  { id: 'uttara-kannada', name: 'Uttara Kannada' },
  { id: 'vijayapura', name: 'Vijayapura' },
  { id: 'yadgir', name: 'Yadgir' },
  { id: 'vijayanagara', name: 'Vijayanagara' }
];

const OXLO_API_KEY = process.env.OXLO_API_KEY;
const OXLO_API_URL = 'https://api.oxlo.ai/v1/chat/completions';
const AI_MODEL = 'deepseek-r1-8b';

async function generateDataForDistrict(district) {
  if (!OXLO_API_KEY) {
    throw new Error('OXLO_API_KEY environment variable is not set.');
  }
  console.log(`Generating data for ${district.name}...`);
  
  const prompt = `Return a raw JSON object (and absolutely nothing else, no markdown formatting, no \`\`\`json blocks) containing rich tourism data for the district "${district.name}" in Karnataka. 
  
  The JSON structure MUST perfectly match this format:
  {
    "id": "${district.id}",
    "name": "${district.name}",
    "region": "STRING (e.g., 'South Karnataka', 'Coastal', 'North Karnataka')",
    "tagline": "STRING (A short, catchy phrase describing the district)",
    "heroImage": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80 (use exactly this placeholder image url)",
    "destinations": [
      {
        "id": "STRING (e.g., 'dest-1')",
        "name": "STRING (Name of the tourist place)",
        "image": "https://images.unsplash.com/photo-1542281286-9e0a16bb7366?w=600&q=80 (use exactly this placeholder)",
        "description": "STRING (A beautiful, engaging 3-sentence description of the place)",
        "type": "STRING (e.g., 'Temple', 'Waterfall', 'Hill Station')",
        "rating": NUMBER (e.g., 4.5),
        "travel": {
          "train": "STRING (e.g., 'Nearest station: Mysuru Junction')",
          "cab": "STRING (e.g., '2 hours from Bangalore via Highway')"
        },
        "insiderTips": ["STRING", "STRING", "STRING"] (3 brief insider tips),
        "youtube": "STRING (A valid youtube search URL like https://www.youtube.com/results?search_query=PLACE+NAME)"
      }
    ]
  }
  
  Provide exactly 4 of the best/most beautiful destinations for this district in the destinations array. Do not include any HTML, markdown blocks, or text outside the JSON object itself. Ensure it is valid, parsable JSON.`;

  try {
    const response = await fetch(OXLO_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OXLO_API_KEY}`
      },
      body: JSON.stringify({
        model: AI_MODEL,
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 2000,
        temperature: 0.7
      })
    });

    if (!response.ok) {
      console.error(`Failed to fetch for ${district.name}: ${response.status} ${response.statusText}`);
      return null;
    }

    const data = await response.json();
    let content = data.choices?.[0]?.message?.content || "";
    
    // Strip <think> tags from deepseek
    content = content.replace(/<think>[\s\S]*?<\/think>/g, '').trim();
    
    // Sometimes it still wraps in markdown JSON blocks
    if (content.startsWith('```json')) {
      content = content.substring(7);
      if (content.endsWith('```')) content = content.slice(0, -3);
    } else if (content.startsWith('```')) {
      content = content.substring(3);
      if (content.endsWith('```')) content = content.slice(0, -3);
    }
    
    return JSON.parse(content.trim());
  } catch (error) {
    console.error(`Error generating data for ${district.name}:`, error.message);
    return null;
  }
}

async function main() {
  const allDistrictsData = {};
  
  const saveProgress = () => {
    const fileContent = `const districts = ${JSON.stringify(allDistrictsData, null, 2)};\n\nmodule.exports = { districts };`;
    fs.writeFileSync(path.join(__dirname, 'data', 'districts.js'), fileContent);
  };

  const chunkArray = (arr, size) => 
    arr.length ? [arr.slice(0, size), ...chunkArray(arr.slice(size), size)] : [];
  
  const chunks = chunkArray(districtsList, 1);
  
  for (const chunk of chunks) {
    console.log(`Processing ${chunk[0].name}...`);
    const results = await Promise.all(chunk.map(d => generateDataForDistrict(d)));
    
    chunk.forEach((district, index) => {
      const data = results[index];
      if (data) Object.assign(allDistrictsData, { [district.id]: data });
    });
    
    saveProgress();
    console.log(`Saved progress for ${chunk[0].name}`);

    // Wait to respect rate limit
    await new Promise(resolve => setTimeout(resolve, 3000));
  }
  
  console.log(`✨ Successfully generated ALL data.`);
}

main();
