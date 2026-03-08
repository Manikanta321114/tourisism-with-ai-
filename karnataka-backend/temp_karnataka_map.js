const fs = require('fs');
const https = require('https');

const url = 'https://raw.githubusercontent.com/civictech-India/INDIA-GEO-JSON-Datasets/master/Karnataka_District_Boundary.json';
https.get(url, (res) => {
    let rawData = '';
    res.on('data', (chunk) => { rawData += chunk; });
    res.on('end', () => {
        try {
            const parsedData = JSON.parse(rawData);
            const districts = parsedData.features.map(f => {
                return f.properties.district || f.properties.District || f.properties.NAME || f.properties.KNDNAME || f.properties.dtname || Object.keys(f.properties).join(',');
            });
            console.log("Found districts:", districts);
            fs.writeFileSync('karnataka.geojson', rawData);
        } catch (e) {
            console.error(e.message);
        }
    });
}).on('error', (e) => {
    console.error(`Got error: ${e.message}`);
});
