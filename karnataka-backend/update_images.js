const fs = require('fs');
const path = require('path');
const fetch = require('node-fetch') || globalThis.fetch;

const districtsDataFile = path.join(__dirname, 'data', 'districts.js');

// Load the current data
let fileContent = fs.readFileSync(districtsDataFile, 'utf8');

// We need to parse everything after `const districts = ` and before `module.exports`
const jsonMatch = fileContent.match(/const districts = (\{[\s\S]*?\});\s*module\.exports/);

if (!jsonMatch) {
  console.error("Could not parse data/districts.js");
  process.exit(1);
}

let districts;
try {
  districts = eval(`(${jsonMatch[1]})`);
} catch (e) {
  console.error("Failed to eval districts data:", e);
  process.exit(1);
}

async function searchWikiImage(query) {
  try {
    // 1. Search for the page
    const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&utf8=&format=json&srlimit=1`;
    const searchRes = await fetch(searchUrl);
    const searchData = await searchRes.json();
    
    if (!searchData.query || !searchData.query.search || searchData.query.search.length === 0) {
      return null;
    }
    
    const title = searchData.query.search[0].title;
    
    // 2. Get main image for the page
    const imgUrl = `https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&titles=${encodeURIComponent(title)}&pithumbsize=800&format=json`;
    const imgRes = await fetch(imgUrl);
    const imgData = await imgRes.json();
    
    const pages = imgData.query.pages;
    const pageId = Object.keys(pages)[0];
    
    if (pages[pageId].thumbnail && pages[pageId].thumbnail.source) {
      return pages[pageId].thumbnail.source;
    }
    
    return null;
  } catch (error) {
    console.error(`Error fetching image for ${query}:`, error.message);
    return null;
  }
}

async function main() {
  console.log("Starting image fetch process...");
  
  const districtKeys = Object.keys(districts);
  let updatedCount = 0;
  
  for (const key of districtKeys) {
    const dist = districts[key];
    console.log(`Processing district: ${dist.name}`);
    
    for (const dest of dist.destinations) {
      // If it's the taj mahal placeholder or unsplash placeholder
      if (dest.image.includes('unsplash.com')) {
        const searchQuery = `${dest.name} ${dist.name} Karnataka`;
        console.log(`  Searching Wiki image for: ${searchQuery}`);
        
        const realImageUrl = await searchWikiImage(searchQuery);
        if (realImageUrl) {
          console.log(`    ✅ Found: ${realImageUrl}`);
          dest.image = realImageUrl;
          updatedCount++;
        } else {
          console.log(`    ❌ No good image found. Trying fallback search...`);
          // Try a slightly broader search without "Karnataka"
          const fallbackUrl = await searchWikiImage(`${dest.name}`);
          if (fallbackUrl) {
           console.log(`    ✅ Found (fallback): ${fallbackUrl}`);
           dest.image = fallbackUrl;
           updatedCount++;
          } else {
            console.log(`    ❌ Still no image found.`);
          }
        }
        
        // Respectful delay for Wikipedia API
        await new Promise(r => setTimeout(r, 3000));
      }
    }
    
    // Periodically save
    const newContent = `const districts = ${JSON.stringify(districts, null, 2)};\n\nmodule.exports = { districts };`;
    fs.writeFileSync(districtsDataFile, newContent);
    console.log(`Saved progress for ${dist.name}...`);
  }
  
  console.log(`\n🎉 Process complete! Updated ${updatedCount} images.`);
}

main();
