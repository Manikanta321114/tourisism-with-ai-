const fs = require('fs');

try {
  const indexHtml = fs.readFileSync('public/index.html', 'utf8');
  const svgHtml = fs.readFileSync('karnataka_svg.html', 'utf8');

  const startIndex = indexHtml.indexOf('        <path d="M55,30');
  const endIndex = indexHtml.indexOf('      </svg>', startIndex);

  if (startIndex !== -1 && endIndex !== -1) {
    const newIndexHtml = indexHtml.substring(0, startIndex) + svgHtml + indexHtml.substring(endIndex);
    fs.writeFileSync('public/index.html', newIndexHtml);
    console.log('Successfully spliced SVG into index.html');
  } else {
    console.error('Could not find injection points in index.html');
    console.log('Start index:', startIndex, 'End index:', endIndex);
  }
} catch (e) {
  console.error('Error during splicing:', e);
}
