const fs = require('fs');

const rawData = `
1. Bengaluru Urban: Bangalore Palace, Lalbagh Botanical Garden, Cubbon Park, Vidhana Soudha, ISKCON Temple
2. Bengaluru Rural: Nandi Hills, Skandagiri Hills, Devanahalli Fort, Avalabetta, Bhoga Nandeeshwara Temple
3. Bagalkot: Badami Caves, Pattadakal (UNESCO Site), Aihole Temples, Banashankari Temple, Mahakuta Temple
4. Ballari: Hampi (UNESCO Site), Virupaksha Temple, Vittala Temple, Lotus Mahal, Tungabhadra Dam
5. Belagavi: Belgaum Fort, Gokak Falls, Yellamma Temple, Godachinmalki Falls, Kittur Fort
6. Bidar: Bidar Fort, Bahmani Tombs, Nanak Jhira Sahib, Rangeen Mahal, Narasimha Jhira Cave
7. Chamarajanagar: Bandipur National Park, Biligiri Rangan Hills, Himavad Gopalaswamy Hills, Male Mahadeshwara Hills, Gaganachukki Falls
8. Chikkaballapur: Nandi Hills, Skandagiri, Avalabetta, Gudibande Fort, Bhoga Nandeeshwara Temple
9. Chikkamagaluru: Mullayanagiri, Baba Budangiri, Kudremukh, Hebbe Falls, Hirekolale Lake
10. Chitradurga: Chitradurga Fort, Hidimbeshwara Temple, Chandravalli Caves, Vani Vilas Sagar Dam, Jogimatti
11. Dakshina Kannada: Mangaladevi Temple, Panambur Beach, Kadri Manjunath Temple, Someshwara Beach, St Aloysius Chapel
12. Davanagere: Kunduvada Lake, Bagali Temple, Bathi Gudda, Eshwara Temple, Anekonda
13. Dharwad: Unkal Lake, Nrupatunga Betta, Someshwara Temple, Karnataka University Campus, Dharwad Fort
14. Gadag: Trikuteshwara Temple, Lakkundi Temples, Dambal, Veeranarayana Temple, Magadi Bird Sanctuary
15. Hassan: Belur Temple, Halebidu Temple, Shravanabelagola, Manjarabad Fort, Gorur Dam
16. Haveri: Siddhesvara Temple, Galageshwara Temple, Bankapura Peacock Sanctuary, Hangal Fort, Utsav Rock Garden
17. Kalaburagi: Gulbarga Fort, Haft Gumbaz, Sharana Basaveshwara Temple, Buddha Vihar, Khaja Bande Nawaz Dargah
18. Kodagu: Abbey Falls, Talakaveri, Raja Seat, Dubare Elephant Camp, Nagarhole National Park
19. Kolar: Kolaramma Temple, Kotilingeshwara Temple, Antaragange Hills, Kolar Gold Fields, Someshwara Temple
20. Koppal: Hampi, Anegundi, Pampa Sarovar, Koppal Fort, Anjanadri Hill
21. Mandya: Brindavan Gardens, KRS Dam, Ranganathittu Bird Sanctuary, Melukote, Shivanasamudra Falls
22. Mysuru: Mysore Palace, Chamundi Hills, Brindavan Gardens, Mysore Zoo, St Philomena Church
23. Raichur: Raichur Fort, Ek Minar Mosque, Manvi Fort, Jaladurga Fort, Krishna River Banks
24. Ramanagara: Ramadevara Betta, Savandurga, Mekedatu, Janapada Loka, Channapatna
25. Shivamogga: Jog Falls, Kodachadri, Agumbe, Sakrebailu Elephant Camp, Sharavathi Valley
26. Tumakuru: Devarayanadurga Hills, Madhugiri Fort, Siddaganga Mutt, Namada Chilume, Pavagada Fort
27. Udupi: Udupi Sri Krishna Temple, Malpe Beach, St Mary’s Island, Kaup Beach, Kodi Bengre
28. Uttara Kannada: Gokarna, Om Beach, Murudeshwar Temple, Yana Caves, Jog Falls
29. Vijayapura: Gol Gumbaz, Ibrahim Rauza, Bijapur Fort, Jamiya Masjid, Malik-e-Maidan Cannon
30. Yadgir: Yadgir Fort, Chandralamba Temple, Krishna River, Gurmitkal, Saidapur
31. Vijayanagara: Hampi Ruins, Virupaksha Temple, Vittala Temple, Lotus Mahal, Elephant Stables
`;

const idMap = {
  'Bengaluru Urban': 'bangalore-urban',
  'Bengaluru Rural': 'bangalore-rural',
  'Bagalkot': 'bagalkot',
  'Ballari': 'ballari',
  'Belagavi': 'belagavi',
  'Bidar': 'bidar',
  'Chamarajanagar': 'chamarajanagar',
  'Chikkaballapur': 'chikballapur',
  'Chikkamagaluru': 'chikmagalur',
  'Chitradurga': 'chitradurga',
  'Dakshina Kannada': 'dakshina-kannada',
  'Davanagere': 'davangere',
  'Dharwad': 'dharwad',
  'Gadag': 'gadag',
  'Hassan': 'hassan',
  'Haveri': 'haveri',
  'Kalaburagi': 'kalaburagi',
  'Kodagu': 'kodagu',
  'Kolar': 'kolar',
  'Koppal': 'koppal',
  'Mandya': 'mandya',
  'Mysuru': 'mysuru',
  'Raichur': 'raichur',
  'Ramanagara': 'ramanagara',
  'Shivamogga': 'shivamogga',
  'Tumakuru': 'tumkur',
  'Udupi': 'udupi',
  'Uttara Kannada': 'uttara-kannada',
  'Vijayapura': 'vijayapura',
  'Yadgir': 'yadgir',
  'Vijayanagara': 'vijayanagara'
};

const makeWikiMapLink = (query) => {
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query);
};

const makeYoutubeLink = (query) => {
    return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(query + " travel vlog");
};

const makeImageLink = (query) => {
  // Using unspash source
  return 'https://source.unsplash.com/600x400/?' + encodeURIComponent(query.replace(' (UNESCO Site)',''));
};

const result = {};

for(const line of rawData.split('\\n')) {
   const trimmed = line.trim();
   if(!trimmed) continue;
   
   // e.g. "1. Bengaluru Urban: Palace, ..."
   const match = trimmed.match(/^\\d+\\.\\s([^:]+):\\s(.*)$/);
   if(match) {
       const districtName = match[1].trim();
       const id = idMap[districtName];
       const placesStr = match[2].trim();
       const places = placesStr.split(',').map(s=>s.trim());
       
       if(id) {
           const destinations = places.map((p, idx) => {
               return {
                   id: id + '-' + (idx+1),
                   name: p,
                   image: 'https://images.unsplash.com/photo-1542281286-9e0a16bb7366?auto=format&fit=crop&q=80&w=400', // Unsplash source is deprecated, use fallback
                   description: "A beautiful and historic destination in " + districtName + ".",
                   map: makeWikiMapLink(p + " " + districtName),
                   youtube: makeYoutubeLink(p + " " + districtName)
               };
           });
           
           result[id] = {
               id: id,
               name: districtName,
               destinations: destinations
           };
       }
   }
}

const jsCode = 'const districts = ' + JSON.stringify(result, null, 2) + ';\n\nmodule.exports = districts;';

fs.writeFileSync('data/districts.js', jsCode);
console.log('Successfully wrote to data/districts.js');
