const fs = require('fs');

let html = fs.readFileSync('public/index.html', 'utf8');

// 1. Add CSS
const cssInjection = `
/* All Districts Showcase */
#all-districts { padding: 6rem 2rem; background: var(--night); }
.districts-showcase-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 2rem; max-width: 1300px; margin: 0 auto; }
.district-showcase-card { background: var(--glass); border: 1px solid var(--glass-border); border-radius: 8px; overflow: hidden; transition: transform 0.3s, box-shadow 0.3s; display: flex; flex-direction: column;}
.district-showcase-card:hover { transform: translateY(-8px); box-shadow: 0 15px 40px rgba(0,0,0,0.4); border-color: rgba(201,148,42,0.4); }
.dsc-img { width: 100%; height: 220px; object-fit: cover; }
.dsc-content { padding: 1.5rem; flex: 1; display:flex; flex-direction:column; }
.dsc-title { font-family: 'Cormorant Garamond', serif; font-size: 1.8rem; font-weight: 600; color: var(--gold); margin-bottom: 0.5rem; }
.dsc-region { font-size: 0.75rem; letter-spacing: 0.15em; text-transform: uppercase; color: var(--text-muted); margin-bottom: 1.5rem; }
.dsc-places-title { font-size: 0.85rem; color: var(--cream); font-weight: 600; margin-bottom: 0.8rem; border-bottom: 1px solid rgba(201,148,42,0.2); padding-bottom: 0.4rem;}
.dsc-places-list { list-style: none; display: flex; flex-direction: column; gap: 0.5rem; padding: 0; margin:0; }
.dsc-place-item { font-size: 0.9rem; color: var(--text-muted); display:flex; align-items:center; gap: 8px; }
.dsc-place-item::before { content: '✦'; color: var(--gold); font-size: 0.7rem; }
`;

html = html.replace('</style>', cssInjection + '\n</style>');

// 2. Add Section HTML
const sectionHtml = `
<!-- ALL 31 DISTRICTS SHOWCASE -->
<section id="all-districts">
  <p class="section-label reveal">Complete Directory</p>
  <h2 class="section-title reveal">All 31 <em style="font-family:'Cormorant Garamond',serif;color:var(--gold)">Districts</em></h2>
  <p class="section-desc reveal">Browse through every district and its top 5 destinations.</p>
  <div class="districts-showcase-grid reveal" id="districtsShowcaseGrid">
     <div class="loading-state" style="grid-column: 1/-1;"><div class="spinner"></div><span>Loading all districts...</span></div>
  </div>
</section>

<!-- FEATURES -->`;

html = html.replace('<!-- FEATURES -->', sectionHtml);

// 3. Add JS to fetch and render
const jsInjection = `
// ============ LOAD ALL DISTRICTS SHOWCASE ============
async function loadAllDistrictsShowcase() {
  try {
    const res = await api.get('/api/districts');
    if(!res.success) return;
    
    // We need to fetch the full district data to get the top 5 places, not just the summary.
    // However, the summary might not contain the destinations array directly depending on the backend.
    // The backend /api/districts route currently just sends a summary. Let's modify the frontend to iterate over the IDs if needed, 
    // BUT looking at the route, it does return the district IDs.
    
    // Actually, the new districts.js structure has destinations inside. So let's fetch each one or just use the local file if possible.
    // Wait, the backend's /api/districts summary doesn't include the destination names. Let's fetch all data by grabbing the raw data file if needed, OR we can fetch them individually (31 calls is fine for now on local, but let's change backend later if needed).
    
    // FOR NOW: Let's fetch the summary, then render. Wait, the summary route in districts.js doesn't return the destination names. 
    // So let's inject a new endpoint or fetch from our global object if we bundled it.
    
    const grid = document.getElementById('districtsShowcaseGrid');
    
    // As a robust workaround, we can fetch the full district data for each ID returned by the summary
    const summaryData = res.data;
    let htmlContent = '';
    
    // To speed up, we'll render placeholders, then populate them as they load inline
    grid.innerHTML = summaryData.map(d => \`
      <div class="district-showcase-card" id="dsc-card-\${d.id}">
         <img src="\${d.heroImage || 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800'}" class="dsc-img" loading="lazy" />
         <div class="dsc-content">
            <div class="dsc-title">\${d.name}</div>
            <div class="dsc-region">\${d.region || 'Karnataka'}</div>
            <div class="dsc-places-title">Top Destinations</div>
            <div class="loading-state" style="padding:1rem;"><div class="spinner" style="width:20px;height:20px;"></div></div>
         </div>
      </div>
    \`).join('');
    
    // Fetch full data for each to get the top 5 places
    for(const d of summaryData) {
        api.get(\`/api/districts/\${d.id}\`).then(distRes => {
           if(distRes.success) {
               const places = distRes.data.destinations.slice(0, 5);
               const placesList = \`<ul class="dsc-places-list">\` + 
                 places.map(p => \`<li class="dsc-place-item">\${p.name}</li>\`).join('') +
                 \`</ul>\`;
                 
               const card = document.getElementById(\`dsc-card-\${d.id}\`);
               if(card) {
                  const contentArea = card.querySelector('.dsc-content');
                  contentArea.innerHTML = \`
                    <div class="dsc-title">\${d.name}</div>
                    <div class="dsc-region">\${d.region || 'Karnataka'}</div>
                    <div class="dsc-places-title">Top 5 Destinations</div>
                    \${placesList}
                  \`;
               }
           }
        });
    }

  } catch (e) {
    console.error("Failed to load districts showcase", e);
  }
}

// Call on startup
setTimeout(loadAllDistrictsShowcase, 1000);
</script>
`;

html = html.replace('</script>\n</body>', jsInjection + '\n</body>');

fs.writeFileSync('public/index.html', html);
console.log('Successfully injected 31 District Showcase section!');
