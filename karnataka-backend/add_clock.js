const fs = require('fs');
let html = fs.readFileSync('public/index.html', 'utf8');

const targetNav = `  <button class="nav-ai-btn" onclick="toggleAI()">✦ AI Planner</button>
</nav>`;

const replaceNav = `  <div style="display: flex; align-items: center; gap: 1.5rem;">
    <div id="liveClock" style="font-family: 'Outfit', sans-serif; font-size: 0.8rem; color: var(--cream); letter-spacing: 0.1em; text-align: right; line-height: 1.2;">
      <div id="liveTime" style="font-weight: 600; color: var(--gold);">--:--</div>
      <div id="liveDate" style="font-size: 0.65rem; color: var(--text-muted);">---</div>
    </div>
    <button class="nav-ai-btn" onclick="toggleAI()">✦ AI Planner</button>
  </div>
</nav>`;

if(html.includes(targetNav)) {
   html = html.replace(targetNav, replaceNav);
} else {
    console.log("Nav target not found");
}

const scriptData = `
<script>
function updateClock() {
  const now = new Date();
  const timeStr = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });
  const dateStr = now.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  const timeEl = document.getElementById('liveTime');
  const dateEl = document.getElementById('liveDate');
  if(timeEl) timeEl.textContent = timeStr;
  if(dateEl) dateEl.textContent = dateStr;
}
setInterval(updateClock, 1000);
updateClock();
</script>
</body>`;

if(html.includes('</body>')) {
    html = html.replace('</body>', scriptData);
}

fs.writeFileSync('public/index.html', html);
console.log('Clock added');
