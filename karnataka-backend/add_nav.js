const fs = require('fs');

let html = fs.readFileSync('public/index.html', 'utf8');

const target = `<div class="nav-links">
    <a href="#map-section">Explore Map</a>
    <a href="#regions">Regions</a>
    <a href="#features">Features</a>
    <a href="#passport">My Passport</a>
  </div>`;
  
const replacement = `<div class="nav-links">
    <a href="#map-section">Explore Map</a>
    <a href="#regions">Regions</a>
    <a href="#features">Features</a>
    <a href="kannada_report.html" style="color:var(--gold); font-weight:600;">✦ ಕನ್ನಡ ವರದಿ (Kannada Report)</a>
  </div>`;

if(html.includes(target)) {
   html = html.replace(target, replacement);
   fs.writeFileSync('public/index.html', html);
   console.log('Successfully added Kannada report to nav');
} else {
   console.log('Target block not found in HTML');
}
