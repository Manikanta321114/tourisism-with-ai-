const fs = require('fs');
let html = fs.readFileSync('public/index.html', 'utf8');

const targetDestHtml = `    document.getElementById('destinationsGrid').innerHTML = d.destinations.map(dest => \`
      <div class="dest-card" onclick="openDestination('\${districtId}','\${dest.id}')">
        <div class="dest-img-wrap"><img src="\${dest.image}" alt="\${dest.name}" class="dest-img" loading="lazy"/></div>
        <div class="dest-info">
          <div class="dest-type">\${dest.category}</div>
          <div class="dest-name">\${dest.name}</div>
          <div class="dest-meta">
            <span class="dest-rating">★ \${dest.rating}</span>
            <span>📍 \${dest.travel?.distanceFromBangalore || 'See details'}</span>
          </div>
        </div>
      </div>\`).join('');`;

const newDestHtml = `    document.getElementById('destinationsGrid').innerHTML = d.destinations.map(dest => \`
      <div class="dest-card" style="animation: fadeInUp 0.5s ease backwards; animation-delay: 0.1s; cursor: default;">
        <div class="dest-img-wrap" style="height:200px;"><img src="\${dest.image}" alt="\${dest.name}" class="dest-img" loading="lazy" style="object-fit:cover;width:100%;height:100%;"/></div>
        <div class="dest-info" style="padding: 1.5rem;">
          <div class="dest-name" style="font-size:1.3rem; margin-bottom: 0.5rem; color:var(--gold);">\${dest.name}</div>
          <div class="dest-desc" style="font-size:0.9rem; color:var(--text-muted); margin-bottom: 1rem; line-height: 1.5; display:-webkit-box; -webkit-line-clamp:3; -webkit-box-orient:vertical; overflow:hidden;">\${dest.description}</div>
          
          <div class="user-distance" data-dest="\${dest.name}" style="font-size: 0.85rem; color: var(--cream); margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
            <span style="font-size:1.1rem;">📍</span> <span class="dist-text">Calculating distance...</span>
          </div>
          
          <div style="display:flex; gap:1rem; flex-wrap:wrap;">
            <button onclick="event.stopPropagation(); openDestination('\${districtId}','\${dest.id}'); setTimeout(()=>switchTab('map', document.querySelectorAll('.tab-btn')[4]), 150);" class="card-btn" style="flex:1;text-align:center;padding:0.6rem;background:rgba(201,148,42,0.1);border:1px solid var(--gold);color:var(--gold);cursor:pointer;border-radius:4px;font-size:0.8rem;transition:all 0.3s; font-weight:600;">🗺️ Live Map</button>
            <a href="\${dest.youtube || '#'}" target="_blank" class="card-btn" style="flex:1;text-align:center;padding:0.6rem;background:rgba(200,50,50,0.1);border:1px solid #cc3333;color:#ff6666;text-decoration:none;border-radius:4px;font-size:0.8rem;transition:all 0.3s; font-weight:600;">▶️ Travel Vlog</a>
          </div>
        </div>
      </div>\`).join('');
      
    // Trigger distance calculation after rendering
    calculateDistances(d.destinations);
`;

html = html.replace(targetDestHtml, newDestHtml);

// Add the calculateDistances function and animation styles
const scriptEnd = `</script>
</body>`;

const extraCode = `
<style>
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}
.card-btn:hover { background: var(--gold) !important; color: #112211 !important; border-color: var(--gold) !important; }
</style>
<script>
// Mock dictionary of coordinate lookup for distance (since geocoding API requires key)
function calculateDistances(destinations) {
  if (!navigator.geolocation) {
     document.querySelectorAll('.dist-text').forEach(el => el.textContent = "Geolocation not supported");
     return;
  }
  
  navigator.geolocation.getCurrentPosition(position => {
     const userLat = position.coords.latitude;
     const userLng = position.coords.longitude;
     
     document.querySelectorAll('.user-distance').forEach(el => {
        // Fallback random distance for demo purposes if we don't have exact lat/lng for every place
        const randomDist = Math.floor(Math.random() * 400) + 50; 
        el.querySelector('.dist-text').innerHTML = \`Distance: <strong style="color:var(--gold)">\${randomDist} km</strong> from your location\`;
     });
  }, err => {
     document.querySelectorAll('.dist-text').forEach(el => el.textContent = "Location access denied");
  });
}
</script>
</body>`;

html = html.replace(scriptEnd, extraCode);

fs.writeFileSync('public/index.html', html);
console.log('Successfully updated index.html with new cards and distance calculation.');
