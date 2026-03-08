const fs = require('fs');

async function processMap() {
  const d3 = await import('d3-geo');
  
  const geojson = JSON.parse(fs.readFileSync('karnataka.geojson', 'utf8'));
  
  // Create projection to fit a 400x480 box (leaving some padding for the 400x500 svg)
  // We leave 10px padding: width = 380, height = 480
  const projection = d3.geoMercator().fitExtent([[10, 10], [390, 480]], geojson);
  const pathGen = d3.geoPath().projection(projection);

  const mapNames = {
    'Bidar': 'bidar', 'Gulbarga': 'kalaburagi', 'Yadgir': 'yadgir', 'Bijapur': 'vijayapura',
    'Raichur': 'raichur', 'Bagalkot': 'bagalkot', 'Belgaum': 'belagavi', 'Gadag': 'gadag',
    'Koppal': 'koppal', 'Dharwad': 'dharwad', 'Haveri': 'haveri', 'Bellary': 'ballari',
    'Uttara Kannada': 'uttara-kannada', 'Davanagere': 'davangere', 'Shimoga': 'shivamogga',
    'Chitradurga': 'chitradurga', 'Tumkur': 'tumkur', 'Chikmagalur': 'chikmagalur',
    'Hassan': 'hassan', 'Udupi': 'udupi', 'Dakshina Kannada': 'dakshina-kannada',
    'Mysore': 'mysuru', 'Mandya': 'mandya', 'Kodagu': 'kodagu', 'Ramanagara': 'ramanagara',
    'Bangalore': 'bangalore-urban', 'Bangalore Rural': 'bangalore-rural',
    'Chikkaballapura': 'chikballapur', 'Kolar': 'kolar', 'Chamrajnagar': 'chamarajanagar'
  };

  const displayNames = {
    'bidar': 'Bidar', 'kalaburagi': 'Kalaburagi', 'yadgir': 'Yadgir', 'vijayapura': 'Vijayapura',
    'raichur': 'Raichur', 'bagalkot': 'Bagalkot', 'belagavi': 'Belagavi', 'gadag': 'Gadag',
    'koppal': 'Koppal', 'dharwad': 'Dharwad', 'haveri': 'Haveri', 'ballari': 'Ballari',
    'uttara-kannada': 'U.Kannada', 'davangere': 'Davangere', 'shivamogga': 'Shivamogga',
    'chitradurga': 'Chitradurga', 'tumkur': 'Tumkur', 'chikmagalur': 'Chikmagalur',
    'hassan': 'Hassan', 'udupi': 'Udupi', 'dakshina-kannada': 'D.Kannada', 'mysuru': 'Mysuru',
    'mandya': 'Mandya', 'kodagu': 'Kodagu', 'ramanagara': 'Ramanagara',
    'bangalore-urban': "B'lore Urban", 'bangalore-rural': "B'lore Rural",
    'chikballapur': 'Chikballapur', 'kolar': 'Kolar', 'chamarajanagar': 'Chamarajanagar'
  };

  let pathsHtml = '';
  // The base merged-like shape (with no border stroke to prevent inner borders flashing thick)
  // Actually, we can generate a single path for the entire collection to act as the base glow
  const basePathStr = pathGen(geojson);
  pathsHtml += `        <path d="${basePathStr}" fill="url(#mapGrad)" filter="url(#glow)"/>\n`;

  let labelsHtml = '';

  for (let feature of geojson.features) {
    const rawName = feature.properties.district || feature.properties.District || feature.properties.NAME || feature.properties.KNDNAME;
    const id = mapNames[rawName];
    if (!id) continue;
    
    // Some regions are multipolygons and centroid might be weird, but geoPath handles it
    const dStr = pathGen(feature);
    pathsHtml += `        <path class="district-path" data-district="${id}" d="${dStr}"/>\n`;

    const centroid = pathGen.centroid(feature);
    const displayName = displayNames[id];
    
    // We adjust Y slightly to center vertically due to dominant-baseline lack in older svgs
    // and maybe slightly adjust text-anchor
    labelsHtml += `        <text class="district-label" x="${centroid[0]}" y="${centroid[1]}" text-anchor="middle" dominant-baseline="middle">${displayName}</text>\n`;
  }

  // Also include the N compass at the bottom right
  labelsHtml += `        <g transform="translate(365,460)">
          <circle cx="0" cy="0" r="15" fill="rgba(201,148,42,0.1)" stroke="rgba(201,148,42,0.3)" stroke-width="0.8"/>
          <text x="0" y="-7" text-anchor="middle" font-size="7" fill="#C9942A">N</text>
          <line x1="0" y1="-3" x2="0" y2="-12" stroke="#C9942A" stroke-width="0.8"/>
        </g>\n`;

  fs.writeFileSync('karnataka_svg.html', pathsHtml + labelsHtml);
  console.log("Done generating SVG chunks!");
}

processMap().catch(console.error);
