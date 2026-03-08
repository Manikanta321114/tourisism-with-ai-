const fs = require('fs');

let html = fs.readFileSync('public/index.html', 'utf8');

// 1. Remove cursor block safely
const startCursor = html.indexOf('// ============ CURSOR ============');
const endCursor = html.indexOf('// ============ HERO CANVAS ============');
if (startCursor !== -1 && endCursor !== -1) {
    html = html.substring(0, startCursor) + html.substring(endCursor);
}

// 2. Fix the compass
// The compass has been pushed out of frame because the newly generated map may have pushed the path boundaries 
// slightly off. We need to move the g transform="translate(365,460)" to a visible position
html = html.replace('transform="translate(365,460)"', 'transform="translate(355,475)"');

// also we might want to make the N bold to ensure it's visible. 
html = html.replace('font-size="7" fill="#C9942A">N</text>', 'font-size="12" font-weight="bold" fill="#C9942A">N</text>');

fs.writeFileSync('public/index.html', html);
console.log('Fixed cursor & compass!');
