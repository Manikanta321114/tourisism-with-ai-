const districts = {
  "bangalore-urban": {
    "id": "bangalore-urban",
    "name": "Bengaluru Urban",
    "region": "South Karnataka",
    "tagline": "Silicon Valley meets Garden City",
    "heroImage": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80",
    "destinations": [
      {
        "id": "dest-1",
        "name": "Lalbagh Botanical Garden",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Glasshouse_and_fountain_at_lalbagh.jpg/960px-Glasshouse_and_fountain_at_lalbagh.jpg",
        "description": "A 240-acre green paradise housing India's largest collection of tropical plants. The iconic Glass House hosts bi-annual flower shows inspired by London's Crystal Palace. Ancient trees, serene lakes, and the 3,000-million-year-old Lalbagh Rock create a natural oasis in the city.",
        "type": "Botanical Garden",
        "rating": 4.7,
        "travel": {
          "train": "Nearest station: Bangalore City Junction (4 km)",
          "cab": "20 minutes from MG Road via KR Road"
        },
        "insiderTips": [
          "Visit at 6 AM to experience morning walkers' culture",
          "Climb the central rock monument for panoramic city views",
          "Try the famous mango mastani drink at nearby juice centers"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Lalbagh+Botanical+Garden+Bangalore"
      },
      {
        "id": "dest-2",
        "name": "Bangalore Palace",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Brigade_Road_Bangalore.jpg/960px-Brigade_Road_Bangalore.jpg",
        "description": "A Tudor-style architectural marvel inspired by Windsor Castle, complete with fortified towers and Gothic windows. The palace interiors feature exquisite Victorian-era furniture and Belgian stained glass. The 45-acre grounds often host international music concerts and cultural events.",
        "type": "Historic Palace",
        "rating": 4.4,
        "travel": {
          "train": "Nearest station: Bangalore Cantt (3 km)",
          "cab": "25 minutes from Kempegowda International Airport"
        },
        "insiderTips": [
          "Rent audio guides for detailed historical context",
          "Check the calendar for open-air theater performances",
          "Photography pass required for professional cameras"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Bangalore+Palace+Tour"
      },
      {
        "id": "dest-3",
        "name": "Cubbon Park",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Cubbon_Park_W.jpg/960px-Cubbon_Park_W.jpg",
        "description": "A 300-acre green lung of Bangalore with over 6,000 trees and neo-classical buildings. Home to the red-painted Attara Kacheri high court and State Central Library. Morning walkers cherish its shaded paths while weekend artists sketch its colonial-era architecture.",
        "type": "Urban Park",
        "rating": 4.6,
        "travel": {
          "train": "Nearest station: Bengaluru East (2 km)",
          "cab": "Central location accessible from all city areas"
        },
        "insiderTips": [
          "Visit the vintage toy train operational on weekends",
          "Attend free yoga sessions at the bandstand at dawn",
          "Look for rare butterfly species near bamboo groves"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Cubbon+Park+Bangalore"
      },
      {
        "id": "dest-4",
        "name": "ISKCON Temple",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Brigade_Road_Bangalore.jpg/960px-Brigade_Road_Bangalore.jpg",
        "description": "One of the world's largest modern Hindu temples, blending Dravidian and ultra-modern architecture. The golden kalash and flagstaff dominate Bangalore's skyline. The temple complex includes a Vedic museum, robotic dioramas, and India's largest 'annadanam' community kitchen.",
        "type": "Temple",
        "rating": 4.5,
        "travel": {
          "train": "Nearest station: Yesvantpur Junction (3 km)",
          "cab": "15 minutes from Majestic Bus Stand"
        },
        "insiderTips": [
          "Attend evening aarti with mesmerizing light effects",
          "Try the pure ghee laddu prasadam",
          "Visit the rooftop garden for city vistas"
        ],
        "youtube": "https://www.youtube.com/results?search_query=ISKCON+Temple+Bangalore"
      }
    ]
  },
  "bangalore-rural": {
    "id": "bangalore-rural",
    "name": "Bengaluru Rural",
    "region": "South Karnataka",
    "tagline": "Where Serene Landscapes Meet Timeless Heritage",
    "heroImage": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80",
    "destinations": [
      {
        "id": "dest-1",
        "name": "Nandi Hills",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Devanahalli_Montage.png/960px-Devanahalli_Montage.png",
        "description": "Perched at 1,478 meters, Nandi Hills offers breathtaking sunrise views and mist-covered valleys. Once a summer retreat for Tipu Sultan, it features ancient temples and colonial-era ruins. Adventure seekers love its paragliding opportunities and scenic cycling trails.",
        "type": "Hill Station",
        "rating": 4.7,
        "travel": {
          "train": "Nearest station: Chikkaballapur Railway Station (28 km)",
          "cab": "1.5 hours from Bengaluru via NH44"
        },
        "insiderTips": [
          "Arrive before dawn to secure parking and witness magical sunrise clouds",
          "Carry a light jacket – it gets windy at the summit",
          "Weekends get crowded; visit on weekdays for tranquility"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Nandi+Hills+Bengaluru"
      },
      {
        "id": "dest-2",
        "name": "Shivagange Betta",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Front_e_view_of_Mirjan_fort1.jpg/960px-Front_e_view_of_Mirjan_fort1.jpg",
        "description": "A striking hill resembling a shivalinga, Shivagange combines spiritual significance with thrilling treks. The 4 km climb passes ancient Gangadhareshwara Temple and offers panoramic views. Natural springs and unique rock formations add to its mystical charm.",
        "type": "Hill & Temple",
        "rating": 4.6,
        "travel": {
          "train": "Nearest station: Dobbspet Railway Station (12 km)",
          "cab": "1 hour from Bengaluru via Tumakuru Road"
        },
        "insiderTips": [
          "Wear sturdy shoes – the rocky path can be slippery",
          "Carry coins for temple offerings and mountain guides",
          "Avoid monsoon due to steep, slippery trails"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Shivagange+Betta"
      },
      {
        "id": "dest-3",
        "name": "Savandurga Hill",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Chunchifalls.jpg/960px-Chunchifalls.jpg",
        "description": "Asia's largest monolith mountain lures trekkers with its challenging trails and rewarding vistas. The hill hosts the Savandi Veerabhadreshwara Temple at its base. The Arkavathi River circling the base creates stunning photographic opportunities at dawn.",
        "type": "Adventure & Pilgrimage",
        "rating": 4.5,
        "travel": {
          "train": "Nearest station: Magadi Road Railway Station (35 km)",
          "cab": "1 hour 20 minutes from Bengaluru via Magadi Road"
        },
        "insiderTips": [
          "Start ascent early – afternoon sun makes climbing strenuous",
          "Hire local guides for hidden cave exploration routes",
          "Carry energy bars and electrolyte drinks"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Savandurga+Hill+Trek"
      },
      {
        "id": "dest-4",
        "name": "Janapada Loka",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Yakshagana_artist%27s_mannequin_on_display_in_the_Janapada_Loka_%28Folk_art_museum%29.jpg/960px-Yakshagana_artist%27s_mannequin_on_display_in_the_Janapada_Loka_%28Folk_art_museum%29.jpg",
        "description": "This vibrant folk art museum preserves Karnataka's rural heritage through 5,000+ artifacts. Interactive exhibits showcase traditional puppetry, masks, and agricultural tools. The open-air amphitheater hosts mesmerizing folk dance performances on weekends.",
        "type": "Cultural Heritage",
        "rating": 4.4,
        "travel": {
          "train": "Nearest station: Ramanagara Railway Station (8 km)",
          "cab": "45 minutes from Bengaluru via Mysuru Highway"
        },
        "insiderTips": [
          "Attend the Saturday puppet shows for a magical experience",
          "Check festival calendar for special craft demonstrations",
          "Photography allowed but avoid flash near delicate textiles"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Janapada+Loka+Bengaluru"
      }
    ]
  },
  "bagalkot": {
    "id": "bagalkot",
    "name": "Bagalkot",
    "region": "North Karnataka",
    "tagline": "Where Heritage Meets the Horizon",
    "heroImage": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80",
    "destinations": [
      {
        "id": "dest-1",
        "name": "Badami Cave Temples",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Badami.JPG/960px-Badami.JPG",
        "description": "Carved into red sandstone cliffs, the Badami Cave Temples showcase exquisite 6th-century rock-cut architecture. The four caves dedicated to Hindu and Jain deities feature intricate carvings, pillars, and sculptures. The view of Agastya Lake from the caves adds to the spiritual ambiance.",
        "type": "Cave Temple",
        "rating": 4.7,
        "travel": {
          "train": "Nearest station: Badami Railway Station",
          "cab": "2-hour drive from Bagalkot city"
        },
        "insiderTips": [
          "Visit early morning to avoid crowds",
          "Carry water for the climb to upper caves",
          "Explore nearby Agastya Lake for sunset views"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Badami+Cave+Temples"
      },
      {
        "id": "dest-2",
        "name": "Pattadakal Monuments",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Badami.JPG/960px-Badami.JPG",
        "description": "A UNESCO World Heritage Site, Pattadakal's temple complex blends North and South Indian architectural styles. The Virupaksha Temple with its detailed narrative carvings and massive Nandi statue stands out. Evening light transforms the sandstone structures into golden marvels.",
        "type": "UNESCO Heritage Site",
        "rating": 4.8,
        "travel": {
          "train": "Nearest station: Badami Railway Station",
          "cab": "30-minute drive from Badami"
        },
        "insiderTips": [
          "Hire a guide to understand symbolic carvings",
          "Attend sound-and-light show during festivals",
          "Visit nearby museum for historical context"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Pattadakal+Monuments"
      },
      {
        "id": "dest-3",
        "name": "Aihole Temple Complex",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/8th_century_Durga_temple_exterior_view%2C_Aihole_Hindu_temples_and_monuments_3.jpg/960px-8th_century_Durga_temple_exterior_view%2C_Aihole_Hindu_temples_and_monuments_3.jpg",
        "description": "Known as the 'Cradle of Indian Temple Architecture', Aihole features over 100 ancient temples spread across a village. The Durga Temple with its semicircular apse and gallery showcases early Chalukyan innovation. Wandering through this open-air museum reveals evolving design patterns.",
        "type": "Historical Temple Complex",
        "rating": 4.6,
        "travel": {
          "train": "Nearest station: Bagalkot Junction",
          "cab": "1-hour drive from Badami"
        },
        "insiderTips": [
          "Wear comfortable shoes for temple-hopping",
          "Try local jowar roti meals nearby",
          "Photograph the unique apsidal Durga Temple structure"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Aihole+Temples"
      },
      {
        "id": "dest-4",
        "name": "Almatti Dam",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/Almatti_Dam_26.jpg/960px-Almatti_Dam_26.jpg",
        "description": "One of India's largest dams, Almatti offers panoramic views of the Krishna River basin. The reservoir's gardens and boating facilities make it a popular picnic spot. Evening laser shows illuminate the dam's engineering marvel against the water.",
        "type": "Dam & Scenic Spot",
        "rating": 4.4,
        "travel": {
          "train": "Nearest station: Bagalkot Junction",
          "cab": "45-minute drive from Bagalkot city"
        },
        "insiderTips": [
          "Visit the viewing gallery for best photos",
          "Check dam water release schedules for spectacular views",
          "Explore nearby Kudala Sangama pilgrimage site"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Almatti+Dam+Bagalkot"
      }
    ]
  },
  "ballari": {
    "id": "ballari",
    "name": "Ballari",
    "region": "North Karnataka",
    "tagline": "Where History Meets Majesty",
    "heroImage": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80",
    "destinations": [
      {
        "id": "dest-1",
        "name": "Hampi Ruins",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Hampi%2C_India%2C_View_of_Hampi_Bazaar_from_Matanga_Hill.jpg/960px-Hampi%2C_India%2C_View_of_Hampi_Bazaar_from_Matanga_Hill.jpg",
        "description": "Explore the UNESCO World Heritage Site of Hampi, the majestic ruins of the Vijayanagara Empire. Marvel at ancient temples, royal complexes, and surreal boulder-strewn landscapes. The iconic Virupaksha Temple and Stone Chariot showcase exquisite Dravidian architecture.",
        "type": "Historical Site",
        "rating": 4.8,
        "travel": {
          "train": "Nearest station: Hospet Junction (13 km)",
          "cab": "1.5-hour drive from Ballari city"
        },
        "insiderTips": [
          "Visit at sunrise for magical golden-hour photography",
          "Wear sturdy shoes for exploring rocky terrain",
          "Try local banana pancakes at Mango Tree Restaurant"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Hampi+Ruins"
      },
      {
        "id": "dest-2",
        "name": "Ballari Fort",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/BELLARY_FORT_2.jpg/960px-BELLARY_FORT_2.jpg",
        "description": "Discover the 16th-century Ballari Fort perched atop a granite hill, offering panoramic city views. The fort's unique blend of Hindu and British colonial architecture features massive stone walls, secret passages, and ancient cannons.",
        "type": "Fort",
        "rating": 4.2,
        "travel": {
          "train": "Nearest station: Ballari Junction",
          "cab": "20-minute drive from city center"
        },
        "insiderTips": [
          "Carry water for the steep climb to the summit",
          "Explore the underground granary storage chambers",
          "Attend the evening light-and-sound show"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Ballari+Fort"
      },
      {
        "id": "dest-3",
        "name": "Tungabhadra Dam",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Hampi%2C_Tungabhadra_River%2C_India.jpg/960px-Hampi%2C_Tungabhadra_River%2C_India.jpg",
        "description": "Admire Karnataka's engineering marvel at Tungabhadra Dam, surrounded by lush gardens and serene waters. The reservoir offers boating opportunities while the dam's massive structure demonstrates post-independence hydroelectric prowess.",
        "type": "Dam/Reservoir",
        "rating": 4.4,
        "travel": {
          "train": "Nearest station: Hosapete Junction",
          "cab": "45-minute drive from Ballari"
        },
        "insiderTips": [
          "Visit the adjacent Brindavan Gardens-style park",
          "Best viewed during monsoon when gates open",
          "Try fresh corn roasted by local vendors"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Tungabhadra+Dam"
      },
      {
        "id": "dest-4",
        "name": "Anjanadri Hill",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Tungabadhra_Dam.jpg/960px-Tungabadhra_Dam.jpg",
        "description": "Climb the sacred Anjanadri Hill, believed to be Lord Hanuman's birthplace. The 575-step ascent leads to a hilltop temple with breathtaking views of the Tungabhadra basin and surrounding boulder fields.",
        "type": "Hill/Pilgrimage",
        "rating": 4.6,
        "travel": {
          "train": "Nearest station: Ballari Junction",
          "cab": "30-minute drive to base village"
        },
        "insiderTips": [
          "Start climb early to avoid midday heat",
          "Watch for playful langur monkeys",
          "Attend evening aarti for spiritual experience"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Anjanadri+Hill"
      }
    ]
  },
  "belagavi": {
    "id": "belagavi",
    "name": "Belagavi",
    "region": "North Karnataka",
    "tagline": "The Heritage & Natural Splendor of Karnataka",
    "heroImage": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80",
    "destinations": [
      {
        "id": "dest-1",
        "name": "Gokak Falls",
        "image": "https://upload.wikimedia.org/wikipedia/commons/a/a7/Gokak_Falls.jpg",
        "description": "Gokak Falls, often called the 'Niagara of Karnataka,' is a majestic waterfall cascading over a sandstone cliff into a verdant gorge. The 19th-century suspension bridge offers thrilling views of the roaring waters, especially during monsoon. The surrounding park and ancient temples add cultural depth to this natural wonder.",
        "type": "Waterfall",
        "rating": 4.6,
        "travel": {
          "train": "Nearest station: Belagavi Railway Station",
          "cab": "1.5-hour drive from Belagavi city"
        },
        "insiderTips": [
          "Visit during monsoon for the most dramatic water flow",
          "Carry binoculars to spot birds near the cliffs",
          "Explore the abandoned British-era electricity generation plant nearby"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Gokak+Falls+Belagavi"
      },
      {
        "id": "dest-2",
        "name": "Belagavi Fort",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Athani_Shivayogi_statue_%26_Dannammadevi_temple%2C_Athani%2C_karnataka.jpg/960px-Athani_Shivayogi_statue_%26_Dannammadevi_temple%2C_Athani%2C_karnataka.jpg",
        "description": "This 13th-century fort showcases a blend of Deccan and Mughal architecture with massive ramparts and intricate carvings. The complex houses ancient mosques, shrines, and the iconic Safa Masjid built by Aurangzeb. The Kamal Basadi Jain temple within the fort features stunning lotus-shaped pillars.",
        "type": "Historical Fort",
        "rating": 4.4,
        "travel": {
          "train": "Nearest station: Belagavi Railway Station",
          "cab": "10-minute drive from Belagavi city center"
        },
        "insiderTips": [
          "Attend the evening light-and-sound show about the fort's history",
          "Look for Persian inscriptions near the mosques",
          "Visit the adjacent Kapileshwar Temple for sunset views"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Belagavi+Fort"
      },
      {
        "id": "dest-3",
        "name": "Godchinamalaki Falls",
        "image": "https://upload.wikimedia.org/wikipedia/commons/d/dd/Gokak_Falls_During_Night.jpg",
        "description": "A hidden gem where the Markandeya River plunges 25 meters into a horseshoe-shaped valley. The falls are surrounded by dense forests teeming with wildlife, including rare bird species. The misty spray creates rainbows, making it a photographer's paradise during golden hours.",
        "type": "Waterfall",
        "rating": 4.3,
        "travel": {
          "train": "Nearest station: Gokak Road Railway Station",
          "cab": "2-hour scenic drive from Belagavi"
        },
        "insiderTips": [
          "Wear sturdy shoes for the short forest trek to the base",
          "Visit between July-September for optimal water flow",
          "Try local jaggery snacks from nearby villages"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Godchinamalaki+Falls"
      },
      {
        "id": "dest-4",
        "name": "Kamal Basadi",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Old_jain_temple_belgaum_%281%29.jpg/960px-Old_jain_temple_belgaum_%281%29.jpg",
        "description": "A 12th-century Jain temple renowned for its exquisite stone carvings and lotus-shaped domes. The sanctum features a 3.5-foot black stone idol of Neminatha surrounded by intricate floral motifs. The peaceful atmosphere and ancient architecture make it a spiritual oasis within Belagavi Fort.",
        "type": "Temple",
        "rating": 4.7,
        "travel": {
          "train": "Nearest station: Belagavi Railway Station",
          "cab": "15-minute drive from Belagavi Bus Stand"
        },
        "insiderTips": [
          "Attend the morning aarti for a meditative experience",
          "Look for the rare 'chakravarti' carvings on pillars",
          "Combine with visits to nearby Jamia Masjid"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Kamal+Basadi+Belagavi"
      }
    ]
  },
  "bidar": {
    "id": "bidar",
    "name": "Bidar",
    "region": "North Karnataka",
    "tagline": "The Crown of Karnataka - Where History Whispers Through Forts",
    "heroImage": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80",
    "destinations": [
      {
        "id": "bidar-fort",
        "name": "Bidar Fort",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Guru_Nanak_Jhira_Sahib_gurdwara_in_Bidar%2C_Jul_2017.jpg/960px-Guru_Nanak_Jhira_Sahib_gurdwara_in_Bidar%2C_Jul_2017.jpg",
        "description": "A magnificent 15th-century fort showcasing Persian architectural influences with its intricate stone carvings and sprawling complex. The massive ramparts house royal palaces, mosques, and secret tunnels. Don't miss the iconic Rangin Mahal with its mother-of-pearl镶嵌 decorations.",
        "type": "Fort",
        "rating": 4.7,
        "travel": {
          "train": "Nearest station: Bidar Railway Station (3 km)",
          "cab": "2-hour drive from Hyderabad via NH44"
        },
        "insiderTips": [
          "Hire a guide to decode hidden architectural symbolism",
          "Explore the underground 'Karez' water system",
          "Capture sunset views from the Takht Mahal terrace"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Bidar+Fort+Karnataka"
      },
      {
        "id": "bahmani-tombs",
        "name": "Bahmani Tombs",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Bahamani_Tombs.JPG/960px-Bahamani_Tombs.JPG",
        "description": "A serene necropolis housing the majestic domed tombs of Bahmani sultans, blending Indo-Islamic architecture. The star attraction is the 12-pillared tomb of Ahmad Shah Wali with its acoustic marvels. The geometric patterns and Quranic inscriptions create a meditative atmosphere.",
        "type": "Historical Monument",
        "rating": 4.4,
        "travel": {
          "train": "Bidar Railway Station (4 km)",
          "cab": "15-minute drive from Bidar city center"
        },
        "insiderTips": [
          "Listen for the echo effect inside Sultan Ahmad's tomb",
          "Visit during golden hour for magical photo opportunities",
          "Look for rare Persian calligraphy styles"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Bahmani+Tombs+Bidar"
      },
      {
        "id": "nanak-jhira",
        "name": "Gurudwara Nanak Jhira Sahib",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Gurdwara_Nanak_Jhira_Sahib.jpg/960px-Gurdwara_Nanak_Jhira_Sahib.jpg",
        "description": "A sacred Sikh shrine where a natural spring miraculously emerged through Guru Nanak's blessing. The crystal-clear 'Amrit Kund' water flows perpetually through marble channels. The white marble complex offers spiritual solace and serves free langar meals daily.",
        "type": "Religious Site",
        "rating": 4.8,
        "travel": {
          "train": "Bidar Railway Station (5 km)",
          "cab": "20-minute drive from Bidar Fort"
        },
        "insiderTips": [
          "Attend the evening Gurbani prayers for immersive experience",
          "Taste the special kadha prasad",
          "Visit during Baisakhi for grand celebrations"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Gurudwara+Nanak+Jhira+Bidar"
      },
      {
        "id": "papanash-temple",
        "name": "Papnash Shiva Temple",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Papnash_temple_%2C_bidar.jpg/960px-Papnash_temple_%2C_bidar.jpg",
        "description": "An ancient cave temple dedicated to Lord Shiva, believed to wash away sins (pap-nash). The sanctum houses a self-manifested lingam surrounded by natural rock formations. The temple pond with sacred fish adds to the mystical ambiance.",
        "type": "Temple",
        "rating": 4.3,
        "travel": {
          "train": "Bidar Railway Station (8 km)",
          "cab": "30-minute drive through rural countryside"
        },
        "insiderTips": [
          "Witness the unique oil lamp ritual in the cave",
          "Feed the temple's sacred fish for blessings",
          "Combine visit with nearby Narasimha Jharni cave"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Papnash+Temple+Bidar"
      }
    ]
  },
  "chamarajanagar": {
    "id": "chamarajanagar",
    "name": "Chamarajanagar",
    "region": "South Karnataka",
    "tagline": "Where Nature Meets Heritage",
    "heroImage": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80",
    "destinations": [
      {
        "id": "dest-1",
        "name": "Biligiri Rangana Hills (BR Hills)",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Hokkubare_Honnebare_peaks_BR_Hills.jpeg/960px-Hokkubare_Honnebare_peaks_BR_Hills.jpeg",
        "description": "Nestled between the Western and Eastern Ghats, BR Hills is a biodiverse paradise housing the ancient Biligiri Ranganathaswamy Temple. The hills offer thrilling trekking trails through dense forests teeming with wildlife, including rare species like the Bengal tiger. Misty mornings and golden sunsets create a surreal atmosphere for nature enthusiasts.",
        "type": "Hill Station & Wildlife Sanctuary",
        "rating": 4.7,
        "travel": {
          "train": "Nearest station: Mysuru Junction (80 km)",
          "cab": "3-hour drive from Mysuru via SH-86"
        },
        "insiderTips": [
          "Visit the temple during sunrise for a spiritual experience",
          "Book safari permits in advance for the Wildlife Sanctuary",
          "Carry binoculars for birdwatching in the forest trails"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Biligiri+Rangana+Hills"
      },
      {
        "id": "dest-2",
        "name": "Himavad Gopalaswamy Betta",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Sri_Male_Mahadeswara_Temple_%2849988691058%29.jpg/960px-Sri_Male_Mahadeswara_Temple_%2849988691058%29.jpg",
        "description": "Karnataka's second-highest peak hosts the 14th-century Gopalaswamy Temple surrounded by rolling grasslands. The name 'Himavad' refers to the perpetual mist that blankets the hill, creating an ethereal landscape. Visitors can spot grazing deer herds and enjoy panoramic views of Bandipur National Park from the summit.",
        "type": "Hill & Temple",
        "rating": 4.6,
        "travel": {
          "train": "Nearest station: Mysuru Junction (75 km)",
          "cab": "2.5-hour drive from Mysuru via NH-766"
        },
        "insiderTips": [
          "Visit between November-February for clear views",
          "Carry warm clothing due to chilly winds at peak",
          "Explore the ancient fort ruins near the temple"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Himavad+Gopalaswamy+Betta"
      },
      {
        "id": "dest-3",
        "name": "Bandipur National Park",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Prince_in_the_Jungle_crop.jpg/960px-Prince_in_the_Jungle_crop.jpg",
        "description": "A flagship tiger reserve sharing borders with three states, Bandipur offers thrilling jungle safaris through dry deciduous forests. The park shelters elephants, gaurs, and over 200 bird species across its sprawling 912 sq km terrain. Evening drives often reveal spectacular wildlife sightings against golden-hour landscapes.",
        "type": "National Park",
        "rating": 4.8,
        "travel": {
          "train": "Nearest station: Mysuru Junction (80 km)",
          "cab": "3-hour drive from Mysuru via NH-766"
        },
        "insiderTips": [
          "Opt for 6 AM safaris for best animal sightings",
          "Stay silent during elephant corridor crossings",
          "Visit the interpretation center for conservation insights"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Bandipur+National+Park"
      },
      {
        "id": "dest-4",
        "name": "Male Mahadeshwara Hills",
        "image": "https://upload.wikimedia.org/wikipedia/commons/9/90/Male_Mahadeswara_temple.jpg",
        "description": "This sacred pilgrimage site features the iconic Male Mahadeshwara Temple dedicated to Lord Shiva, surrounded by lush forests. The hills offer adventurous cave explorations and nature trails leading to hidden waterfalls. Annual festivals transform the area into a vibrant hub of cultural performances and rituals.",
        "type": "Pilgrimage & Nature",
        "rating": 4.5,
        "travel": {
          "train": "Nearest station: Chamarajanagar (40 km)",
          "cab": "1.5-hour drive from Chamarajanagar town"
        },
        "insiderTips": [
          "Attend the spectacular Deepotsava festival lights",
          "Try local ragi mudde meals at hilltop eateries",
          "Wear sturdy shoes for cave exploration"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Male+Mahadeshwara+Hills"
      }
    ]
  },
  "chikballapur": {
    "id": "chikballapur",
    "name": "Chikkaballapur",
    "region": "South Karnataka",
    "tagline": "Where Hills Whisper Heritage",
    "heroImage": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80",
    "destinations": [
      {
        "id": "nandi-hills",
        "name": "Nandi Hills",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Sunrise_at_Nandi_Hills.jpg/960px-Sunrise_at_Nandi_Hills.jpg",
        "description": "Perched at 1,478 meters, Nandi Hills offers breathtaking sunrise views over mist-cloaked valleys. Its historic fortifications and temples, like the Yoga Nandeeshwara Temple, echo the grandeur of Tipu Sultan's era. Adventure seekers flock here for paragliding and trekking through lush trails.",
        "type": "Hill Station",
        "rating": 4.7,
        "travel": {
          "train": "Nearest station: Chikkaballapur Junction",
          "cab": "1.5 hours from Bangalore via NH44"
        },
        "insiderTips": [
          "Arrive before dawn to secure a spot for sunrise viewing",
          "Carry a light jacket – mornings are chilly even in summer",
          "Weekday visits avoid crowds from Bangalore"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Nandi+Hills"
      },
      {
        "id": "bhoga-nandeeshwara",
        "name": "Bhoga Nandeeshwara Temple",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Bhoga_Nandeeshwara_Temple_-_North_Side_View.jpg/960px-Bhoga_Nandeeshwara_Temple_-_North_Side_View.jpg",
        "description": "A 9th-century architectural masterpiece blending Chola and Vijayanagara styles, this temple complex dazzles with intricately carved pillars and sacred water tanks. The eternal flame in the sanctum has burned uninterrupted for centuries. Surrounded by ancient mango groves, it radiates spiritual tranquility.",
        "type": "Temple",
        "rating": 4.5,
        "travel": {
          "train": "Nearest station: Chikkaballapur Junction",
          "cab": "1 hour from Bangalore via NH44"
        },
        "insiderTips": [
          "Attend evening aarti for a magical atmosphere",
          "Explore the hidden underground Shiva lingam chamber",
          "Combine with a visit to nearby Nandi Hills"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Bhoga+Nandeeshwara+Temple"
      },
      {
        "id": "skandagiri-hills",
        "name": "Skandagiri Hills",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Skandagiri.jpg/960px-Skandagiri.jpg",
        "description": "Known as Kalavara Durga, these hills offer thrilling night treks to 1,450 meters through moonlit trails. The ruined 18th-century fort at the summit reveals panoramic views of twinkling villages below. Foggy dawns create an ethereal landscape beloved by photographers.",
        "type": "Trekking Spot",
        "rating": 4.6,
        "travel": {
          "train": "Nearest station: Chikkaballapur Junction",
          "cab": "1.25 hours from Bangalore via NH44"
        },
        "insiderTips": [
          "Strictly follow guided groups for night treks",
          "Wear sturdy shoes for rocky terrain",
          "Carry energy snacks and headlamps"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Skandagiri+Hills"
      },
      {
        "id": "muddenahalli-museum",
        "name": "Sri Sathya Sai Loka Museum",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/At_New_York_City_2024_070.jpg/960px-At_New_York_City_2024_070.jpg",
        "description": "Celebrating Sri Sathya Sai Baba's legacy, this high-tech museum uses holograms and interactive displays to showcase India's spiritual heritage. The adjacent birth home offers serene meditation spaces. Lush gardens feature sculptures depicting universal human values.",
        "type": "Heritage Museum",
        "rating": 4.4,
        "travel": {
          "train": "Nearest station: Chikkaballapur Junction",
          "cab": "30 minutes from Chikkaballapur city"
        },
        "insiderTips": [
          "Attend the evening light-and-sound show",
          "Visit the nearby Sri Guru Paduka Mandir",
          "Try the free community meals at Annapoorna canteen"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Sathya+Sai+Loka+Museum"
      }
    ]
  },
  "chikmagalur": {
    "id": "chikmagalur",
    "name": "Chikkamagaluru",
    "region": "South Karnataka",
    "tagline": "The Coffee Land of Karnataka",
    "heroImage": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80",
    "destinations": [
      {
        "id": "dest-1",
        "name": "Mullayanagiri Peak",
        "image": "https://images.unsplash.com/photo-1542281286-9e0a16bb7366?w=600&q=80",
        "description": "Mullayanagiri Peak, the highest summit in Karnataka, offers breathtaking panoramic views of the Western Ghats. The trek through lush green trails and mist-covered slopes is a favorite among adventure enthusiasts. Sunrise and sunset paint the sky in surreal hues, making it a photographer's paradise.",
        "type": "Hill Station",
        "rating": 4.7,
        "travel": {
          "train": "Nearest station: Kadur Junction (40 km)",
          "cab": "1.5-hour drive from Chikkamagaluru town via scenic routes"
        },
        "insiderTips": [
          "Start early to avoid midday heat and crowds",
          "Carry water and light snacks for the trek",
          "Check weather conditions as fog can reduce visibility"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Mullayanagiri+Peak"
      },
      {
        "id": "dest-2",
        "name": "Bhadra Wildlife Sanctuary",
        "image": "https://upload.wikimedia.org/wikipedia/commons/c/cd/2006-Tigers-and-Gaurs.jpg",
        "description": "Bhadra Wildlife Sanctuary is a biodiversity hotspot teeming with tigers, leopards, and over 300 bird species. The dense forests and serene Bhadra River create an ideal habitat for wildlife enthusiasts. Jeep safaris offer thrilling encounters with nature in its rawest form.",
        "type": "Wildlife Sanctuary",
        "rating": 4.4,
        "travel": {
          "train": "Nearest station: Kadur Junction (38 km)",
          "cab": "1-hour 20-minute drive from Chikkamagaluru"
        },
        "insiderTips": [
          "Visit between November-February for optimal animal sightings",
          "Carry binoculars for birdwatching",
          "Follow strict park guidelines during safaris"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Bhadra+Wildlife+Sanctuary"
      },
      {
        "id": "dest-3",
        "name": "Hebbe Falls",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Hebbe_Falls.JPG/960px-Hebbe_Falls.JPG",
        "description": "Hebbe Falls cascades dramatically in two stages through dense coffee plantations, surrounded by emerald-green forests. The thunderous roar of water plunging 168 meters creates a mesmerizing atmosphere. Visitors can trek or take a rugged jeep ride through the estate roads to reach this natural wonder.",
        "type": "Waterfall",
        "rating": 4.6,
        "travel": {
          "train": "Nearest station: Birur Junction (65 km)",
          "cab": "2-hour drive via Kemmangundi Road"
        },
        "insiderTips": [
          "Wear sturdy shoes for the rocky terrain",
          "Visit during monsoon for maximum water flow",
          "Try local snacks at nearby stalls"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Hebbe+Falls+Chikmagalur"
      },
      {
        "id": "dest-4",
        "name": "Kemmangundi Hill Station",
        "image": "https://upload.wikimedia.org/wikipedia/commons/6/64/Kemmangundi_fog.JPG",
        "description": "Kemmangundi enchants visitors with its manicured gardens, misty valleys, and panoramic viewpoints. The Z Point trek reveals stunning vistas of Baba Budangiri hills and cascading streams. Cool climate and tranquil ambiance make it perfect for nature retreats.",
        "type": "Hill Station",
        "rating": 4.5,
        "travel": {
          "train": "Nearest station: Tarikere Junction (55 km)",
          "cab": "1.5-hour drive through winding ghat roads"
        },
        "insiderTips": [
          "Visit the Raj Bhavan garden for floral displays",
          "Carry light woolens even in summer",
          "Explore nearby Shanti Falls for hidden beauty"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Kemmangundi+Hill+Station"
      }
    ]
  },
  "chitradurga": {
    "id": "chitradurga",
    "name": "Chitradurga",
    "region": "South Karnataka",
    "tagline": "Land of Valiant Forts and Timeless Heritage",
    "heroImage": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80",
    "destinations": [
      {
        "id": "dest-1",
        "name": "Chitradurga Fort",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/GALIMANTAPA.jpg/960px-GALIMANTAPA.jpg",
        "description": "A majestic 17th-century hill fortress with seven concentric walls, Chitradurga Fort showcases ingenious defense architecture blended with natural boulders. Explore hidden tunnels, ancient temples, and the legendary Onake Obavva's window. The panoramic views from its ramparts reveal the district's rugged beauty.",
        "type": "Fort",
        "rating": 4.7,
        "travel": {
          "train": "Nearest station: Chitradurga Railway Station",
          "cab": "3-hour drive from Bangalore via NH48"
        },
        "insiderTips": [
          "Start early to avoid midday heat while exploring the vast complex",
          "Wear sturdy shoes for climbing uneven stone steps",
          "Hire a guide to uncover hidden stories of the fort's secret passages"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Chitradurga+Fort"
      },
      {
        "id": "dest-2",
        "name": "Vani Vilas Sagar Dam",
        "image": "https://images.unsplash.com/photo-1542281286-9e0a16bb7366?w=600&q=80",
        "description": "This picturesque 19th-century dam creates a serene reservoir surrounded by rocky hills, offering perfect sunset views. Built across the Vedavathi River, it's a popular spot for boating and picnics. The adjacent garden and ancient temples add cultural charm to the natural setting.",
        "type": "Dam/Lake",
        "rating": 4.3,
        "travel": {
          "train": "Nearest station: Chitradurga Railway Station",
          "cab": "30-minute drive from Chitradurga town"
        },
        "insiderTips": [
          "Carry drinking water as facilities are limited",
          "Visit the nearby Siddheshvara Temple for its unique architecture",
          "Monsoon season offers the most dramatic water views"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Vani+Vilas+Sagar+Dam"
      },
      {
        "id": "dest-3",
        "name": "Jogimatti Hill Station",
        "image": "https://upload.wikimedia.org/wikipedia/commons/b/b7/Jogimatti.jpg",
        "description": "Karnataka's first wildlife sanctuary, Jogimatti offers cool climate and dense forests at 3,800 feet elevation. Trek through shaded paths to discover natural springs, viewpoints, and rare wildlife. The colonial-era forest rest house adds historic charm to this ecological paradise.",
        "type": "Hill Station",
        "rating": 4.4,
        "travel": {
          "train": "Nearest station: Chitradurga Railway Station",
          "cab": "45-minute drive from Chitradurga city center"
        },
        "insiderTips": [
          "Best visited between October-February for pleasant weather",
          "Carry binoculars for birdwatching opportunities",
          "Obtain forest department permission for overnight stays"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Jogimatti+Hill+Station"
      },
      {
        "id": "dest-4",
        "name": "Chandravalli Caves",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Pre-_Historic_Site%2CChitradurga.JPG/960px-Pre-_Historic_Site%2CChitradurga.JPG",
        "description": "An archaeological marvel featuring ancient rock-cut caves dating back to 1st century BCE. Explore interconnected chambers with historic inscriptions, prehistoric paintings, and unique natural ventilation systems. The site offers fascinating insights into early human settlements and Buddhist influences.",
        "type": "Archaeological Site",
        "rating": 4.2,
        "travel": {
          "train": "Nearest station: Chitradurga Railway Station",
          "cab": "20-minute drive from Chitradurga Fort"
        },
        "insiderTips": [
          "Bring a flashlight to explore darker chambers",
          "Combine visit with nearby Ankali Mutt for spiritual experience",
          "Respect 'no flash photography' rules for preservation"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Chandravalli+Caves"
      }
    ]
  },
  "dakshina-kannada": {
    "id": "dakshina-kannada",
    "name": "Dakshina Kannada",
    "region": "Coastal",
    "tagline": "Where Rivers Meet the Arabian Sea",
    "heroImage": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80",
    "destinations": [
      {
        "id": "dest-1",
        "name": "Panambur Beach",
        "image": "https://upload.wikimedia.org/wikipedia/commons/2/23/Panambur_Beach_Mangalore.jpg",
        "description": "Panambur Beach enchants visitors with its golden sands, thrilling water sports, and vibrant sunset views. The lighthouse offers panoramic coastal vistas, while the annual International Kite Festival adds a splash of color to the skies. Its lively atmosphere makes it a favorite for families and adventure seekers alike.",
        "type": "Beach",
        "rating": 4.5,
        "travel": {
          "train": "Nearest station: Mangaluru Junction",
          "cab": "20 minutes from Mangaluru city center"
        },
        "insiderTips": [
          "Visit during sunset for mesmerizing sky hues",
          "Try jet skiing or banana boat rides",
          "Check festival dates for cultural events"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Panambur+Beach+Mangaluru"
      },
      {
        "id": "dest-2",
        "name": "St. Mary's Island",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/DR0085DSC_1767.jpg/960px-DR0085DSC_1767.jpg",
        "description": "A geological marvel with hexagonal basalt rock formations formed by volcanic activity millions of years ago. The island's crystal-clear waters and coconut groves create a serene escape. Legend claims Portuguese explorer Vasco da Gama landed here in 1498, adding historical intrigue.",
        "type": "Geological Site",
        "rating": 4.7,
        "travel": {
          "train": "Nearest station: Udupi Railway Station",
          "cab": "1-hour drive from Malpe Beach followed by a short ferry ride"
        },
        "insiderTips": [
          "Visit during low tide to explore rock formations",
          "Carry snacks and water as facilities are limited",
          "Wear sturdy shoes for rocky terrain"
        ],
        "youtube": "https://www.youtube.com/results?search_query=St+Marys+Island+Karnataka"
      },
      {
        "id": "dest-3",
        "name": "Shri Manjunatha Temple, Dharmasthala",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Dharmasthala_1.jpg/960px-Dharmasthala_1.jpg",
        "description": "A unique blend of Jain and Hindu traditions, this 800-year-old temple is renowned for its spiritual ambiance and grand architecture. The temple complex features a massive Bahubali statue and serves free meals to thousands daily through its Annadanam initiative.",
        "type": "Temple",
        "rating": 4.8,
        "travel": {
          "train": "Nearest station: Mangaluru Junction",
          "cab": "75 km from Mangaluru via BC Road"
        },
        "insiderTips": [
          "Attend the evening Laksha Deepotsava lamp ceremony",
          "Visit the temple museum showcasing ancient artifacts",
          "Respect dress code: traditional attire preferred"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Dharmasthala+Temple+Tour"
      },
      {
        "id": "dest-4",
        "name": "Sultan Battery",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Falnir_skylines_viewed_from_Kankanady.jpg/960px-Falnir_skylines_viewed_from_Kankanady.jpg",
        "description": "A historic watchtower built by Tipu Sultan in 1784 to guard against British naval forces. The laterite stone structure stands amid mangrove forests and backwaters, offering a glimpse into maritime history. Boat rides through the surrounding waterways reveal rich biodiversity.",
        "type": "Historical Monument",
        "rating": 4.3,
        "travel": {
          "train": "Nearest station: Mangaluru Junction",
          "cab": "6 km from Mangaluru city center"
        },
        "insiderTips": [
          "Combine visit with a boat tour of Gurupura River",
          "Best photographed during golden hour",
          "Look for kingfishers and otters in the ecosystem"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Sultan+Battery+Mangaluru"
      }
    ]
  },
  "davangere": {
    "id": "davangere",
    "name": "Davanagere",
    "region": "Central Karnataka",
    "tagline": "Heart of Karnataka: Where Heritage Meets Flavor",
    "heroImage": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80",
    "destinations": [
      {
        "id": "harihareshwara-temple",
        "name": "Harihareshwara Temple",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Harihareshwara_temple_at_Harihar.JPG/960px-Harihareshwara_temple_at_Harihar.JPG",
        "description": "A 12th-century temple dedicated to Lord Shiva, renowned for its intricate Hoysala architecture. The temple's unique fusion of Shaiva and Vaishnava iconography makes it a significant pilgrimage site. Visitors marvel at the detailed carvings and serene spiritual ambiance.",
        "type": "Temple",
        "rating": 4.7,
        "travel": {
          "train": "Nearest station: Davanagere Railway Station (20 km)",
          "cab": "30-minute drive from Davanagere city center"
        },
        "insiderTips": [
          "Visit during early morning for a tranquil experience.",
          "Attend the evening aarti for mesmerizing rituals.",
          "Explore nearby markets for traditional stone carvings."
        ],
        "youtube": "https://www.youtube.com/results?search_query=Harihareshwara+Temple+Davanagere"
      },
      {
        "id": "kunduvada-kere",
        "name": "Kunduvada Kere",
        "image": "https://images.unsplash.com/photo-1542281286-9e0a16bb7366?w=600&q=80",
        "description": "A serene lake surrounded by lush greenery, ideal for boating and birdwatching. The calm waters mirror vibrant sunsets, creating a photographer's paradise. Local folklore adds mystical charm to this peaceful retreat.",
        "type": "Lake",
        "rating": 4.3,
        "travel": {
          "train": "Nearest station: Davanagere Railway Station (15 km)",
          "cab": "25-minute drive from Davanagere city center"
        },
        "insiderTips": [
          "Carry binoculars to spot migratory birds in winter.",
          "Try crispy benne dosa at lakeside eateries.",
          "Visit weekdays for quieter surroundings."
        ],
        "youtube": "https://www.youtube.com/results?search_query=Kunduvada+Kere+Davanagere"
      },
      {
        "id": "tholthadi-sanctuary",
        "name": "Tholthadi Bird Sanctuary",
        "image": "https://images.unsplash.com/photo-1542281286-9e0a16bb7366?w=600&q=80",
        "description": "A biodiversity hotspot hosting migratory birds like painted storks and spot-billed pelicans. Dense foliage and tranquil water bodies create an avian wonderland. Perfect for nature walks and wildlife photography enthusiasts.",
        "type": "Wildlife Sanctuary",
        "rating": 4.6,
        "travel": {
          "train": "Nearest station: Harihar Railway Station (25 km)",
          "cab": "40-minute drive from Davanagere"
        },
        "insiderTips": [
          "Visit November-February for peak bird activity.",
          "Wear muted colors to blend with the environment.",
          "Carry zoom lenses for best photography results."
        ],
        "youtube": "https://www.youtube.com/results?search_query=Tholthadi+Bird+Sanctuary+Davanagere"
      },
      {
        "id": "kondajji-lake",
        "name": "Kondajji Lake",
        "image": "https://images.unsplash.com/photo-1542281286-9e0a16bb7366?w=600&q=80",
        "description": "Sprawling waterbody famous for pedal boating and scenic picnics. Surrounded by rolling hills offering short treks with panoramic views. Evening breezes make it a popular local hangout spot.",
        "type": "Lake",
        "rating": 4.4,
        "travel": {
          "train": "Nearest station: Davanagere Railway Station (10 km)",
          "cab": "20-minute drive from city center"
        },
        "insiderTips": [
          "Rent paddle boats during golden hour.",
          "Explore nearby 16th-century fort ruins.",
          "Taste spicy mirchi bajjis at food stalls."
        ],
        "youtube": "https://www.youtube.com/results?search_query=Kondajji+Lake+Davanagere"
      }
    ]
  },
  "dharwad": {
    "id": "dharwad",
    "name": "Dharwad",
    "region": "North Karnataka",
    "tagline": "The Cultural and Educational Heart of Karnataka",
    "heroImage": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80",
    "destinations": [
      {
        "id": "dest-1",
        "name": "Unkal Lake",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Chandramouleshware_Temple.JPG/960px-Chandramouleshware_Temple.JPG",
        "description": "A serene lake surrounded by lush gardens and a picturesque sunset viewpoint. Enjoy boating on calm waters or stroll along the landscaped pathways. The iconic floating statue of Swami Vivekananda adds spiritual charm to this urban oasis.",
        "type": "Lake/Park",
        "rating": 4.5,
        "travel": {
          "train": "Nearest station: Dharwad Railway Station",
          "cab": "15 minutes from Hubli city center"
        },
        "insiderTips": [
          "Visit during golden hour for magical sunset reflections",
          "Try local street snacks at evening food stalls",
          "Weekday mornings offer peaceful walks"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Unkal+Lake+Dharwad"
      },
      {
        "id": "dest-2",
        "name": "Dharwad Fort",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Karnataka_University_Clock_Tower%2C_Dharwad%2C_India_240531.jpg/960px-Karnataka_University_Clock_Tower%2C_Dharwad%2C_India_240531.jpg",
        "description": "A 12th-century historical marvel showcasing Indo-Islamic architecture. Explore ancient bastions, secret tunnels, and the iconic Saptamatrika Temple within its walls. The fort's twilight illumination creates a hauntingly beautiful atmosphere.",
        "type": "Historical Fort",
        "rating": 4.2,
        "travel": {
          "train": "Nearest station: Dharwad Railway Station",
          "cab": "10 minutes from Dharwad city center"
        },
        "insiderTips": [
          "Hire a guide to understand hidden architectural details",
          "Wear comfortable shoes for uneven pathways",
          "Combine visit with nearby Shri Siddharoodha Math"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Dharwad+Fort"
      },
      {
        "id": "dest-3",
        "name": "Nrupatunga Betta",
        "image": "https://images.unsplash.com/photo-1542281286-9e0a16bb7366?w=600&q=80",
        "description": "A panoramic hillock offering 360° views of Dharwad-Hubli twin cities. Popular for sunrise hikes and paragliding adventures. The summit features a unique musical fountain and meditation spaces amidst granite formations.",
        "type": "Hill Station",
        "rating": 4.6,
        "travel": {
          "train": "Nearest station: Hubli Junction",
          "cab": "30 minutes from Dharwad city"
        },
        "insiderTips": [
          "Carry water for the 300-step climb",
          "Full moon nights offer magical city views",
          "Attend weekend cultural programs at amphitheater"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Nrupatunga+Betta"
      },
      {
        "id": "dest-4",
        "name": "Chandramouleshwara Temple",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Chandramouleshware_Temple.JPG/960px-Chandramouleshware_Temple.JPG",
        "description": "An 11th-century Chalukyan masterpiece dedicated to Lord Shiva. Marvel at intricate stone carvings and the unique three-faced Shiva idol. The temple's acoustics create natural echoes during Vedic chants.",
        "type": "Temple",
        "rating": 4.4,
        "travel": {
          "train": "Nearest station: Dharwad Railway Station",
          "cab": "20 minutes from Hubli Airport"
        },
        "insiderTips": [
          "Attend evening aarti for spiritual experience",
          "Photography restricted in sanctum - respect rules",
          "Combine with visit to nearby Utsav Rock Garden"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Chandramouleshwara+Temple+Dharwad"
      }
    ]
  },
  "gadag": {
    "id": "gadag",
    "name": "Gadag",
    "region": "North Karnataka",
    "tagline": "Where Heritage Meets Serenity in Stone",
    "heroImage": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80",
    "destinations": [
      {
        "id": "dest-1",
        "name": "Trikuteshwara Temple Complex",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Gadag_Trikuteshwara_temple_complex_3.JPG/960px-Gadag_Trikuteshwara_temple_complex_3.JPG",
        "description": "A magnificent 11th-century Chalukyan marvel featuring three shrines dedicated to Shiva. Admire intricate stone carvings depicting mythological scenes and unique Saraswati temple within the complex. The fusion of Dravidian and Nagara architectural styles makes it an archaeologist's delight.",
        "type": "Temple",
        "rating": 4.5,
        "travel": {
          "train": "Nearest station: Gadag Junction (2 km)",
          "cab": "1.5 hours from Hubli via NH67"
        },
        "insiderTips": [
          "Visit during Maha Shivaratri for special illuminations",
          "Look for the rare carved Nandi with nine ornaments",
          "Combine with nearby Veeranarayana Temple visit"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Trikuteshwara+Temple+Gadag"
      },
      {
        "id": "dest-2",
        "name": "Lakkundi",
        "image": "https://upload.wikimedia.org/wikipedia/commons/f/fa/Veera_Narayana_Temple%2C_Gadag.jpg",
        "description": "Step back in time at this ancient town with 50+ medieval temples and spectacular stepwells. The star attraction is Kashivishwanatha Temple with its ornate doorway and lathe-turned pillars. Don't miss the unique Brahma Jinalaya - a rare Jain temple dedicated to Mahavira.",
        "type": "Heritage Site",
        "rating": 4.3,
        "travel": {
          "train": "Gadag Junction (11 km)",
          "cab": "25-minute drive from Gadag city"
        },
        "insiderTips": [
          "Explore the 40-step Mushakavati stepwell) at sunset",
          "Visit Archaeological Museum for excavated sculptures",
          "Wear sturdy shoes for uneven stone pathways"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Lakkundi+Gadag"
      },
      {
        "id": "dest-3",
        "name": "Veera Narayana Temple",
        "image": "https://upload.wikimedia.org/wikipedia/commons/f/fa/Veera_Narayana_Temple%2C_Gadag.jpg",
        "description": "A living temple complex showcasing Hoysala and Chalukyan architecture, famous for its 12th-century black stone idol of Lord Vishnu. The temple's musical pillars and detailed friezes depicting Ramayana scenes create an immersive spiritual experience.",
        "type": "Temple",
        "rating": 4.2,
        "travel": {
          "train": "In Gadag city center",
          "cab": "Walkable from Gadag bus stand"
        },
        "insiderTips": [
          "Attend the morning Suprabhata Seva ritual",
          "Look for the unique 'talking' pillars in sanctum",
          "Try local Maddur Vada at nearby stalls"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Veera+Narayana+Temple+Gadag"
      },
      {
        "id": "dest-4",
        "name": "Sudi",
        "image": "https://upload.wikimedia.org/wikipedia/en/thumb/5/53/SudiJoduKalasadaGudi.jpg/960px-SudiJoduKalasadaGudi.jpg",
        "description": "An open-air museum of Chalukyan architecture with the majestic Twin Towered Temple and colossal Nandi statue. The 1,000-year-old Sudi Gateway Arch stands as a testament to ancient engineering marvels, surrounded by serene farmland landscapes.",
        "type": "Heritage Site",
        "rating": 4,
        "travel": {
          "train": "Nearest station: Gadag Junction (30 km)",
          "cab": "45-minute drive through rural countryside"
        },
        "insiderTips": [
          "Hire a local guide to decode temple inscriptions",
          "Visit the nearby Nagavi double basement temple",
          "Carry water as facilities are limited"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Sudi+Gadag"
      }
    ]
  },
  "hassan": {
    "id": "hassan",
    "name": "Hassan",
    "region": "South Karnataka",
    "tagline": "Land of Ancient Temples and Scenic Landscapes",
    "heroImage": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80",
    "destinations": [
      {
        "id": "dest-1",
        "name": "Belur Chennakeshava Temple",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/The_Courtyard_of_Chennakesava_Temple_-_Belur.jpg/960px-The_Courtyard_of_Chennakesava_Temple_-_Belur.jpg",
        "description": "A masterpiece of Hoysala architecture, this 12th-century temple features intricate stone carvings depicting mythological scenes. The star-shaped platform and rotating Nandi statue showcase exceptional craftsmanship. It remains an active place of worship and a UNESCO World Heritage Site contender.",
        "type": "Temple",
        "rating": 4.7,
        "travel": {
          "train": "Nearest station: Hassan Junction (35 km)",
          "cab": "3 hours from Bangalore via NH75"
        },
        "insiderTips": [
          "Attend evening aarti for a spiritual experience",
          "Hire a guide to understand symbolic carvings",
          "Combine with Halebidu for a full Hoysala trail"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Belur+Chennakeshava+Temple"
      },
      {
        "id": "dest-2",
        "name": "Halebidu Hoysaleswara Temple",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Hoysaleshwara_temple_in_Monsoon.JPG/960px-Hoysaleshwara_temple_in_Monsoon.JPG",
        "description": "Renowned for its extraordinary soapstone sculptures, this twin temple complex boasts over 20,000 meticulously carved figures. The unfinished structure reveals ancient construction techniques, while the Nandi mantapa houses two magnificent bull statues. Evening light enhances the temple's golden hues dramatically.",
        "type": "Temple",
        "rating": 4.6,
        "travel": {
          "train": "Nearest station: Hassan Junction (32 km)",
          "cab": "3 hours from Bangalore via Belur Road"
        },
        "insiderTips": [
          "Use torch to examine basement carvings",
          "Visit archaeological museum nearby",
          "Try local jaggery-based sweets post-visit"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Halebidu+Hoysaleswara+Temple"
      },
      {
        "id": "dest-3",
        "name": "Shravanabelagola Gommateshwara Statue",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Gommateshwara%2C_Shravanabelagola.jpg/960px-Gommateshwara%2C_Shravanabelagola.jpg",
        "description": "This 57-foot monolithic statue of Lord Bahubali stands atop Vindhyagiri Hill, accessible via 614 carved steps. The world's tallest free-standing monolithic statue attracts Jain pilgrims during Mahamastakabhisheka festival. Panoramic views of Hassan district unfold from the hilltop.",
        "type": "Pilgrimage",
        "rating": 4.8,
        "travel": {
          "train": "Nearest station: Hassan Junction (50 km)",
          "cab": "3.5 hours from Bangalore via NH75"
        },
        "insiderTips": [
          "Climb barefoot as per tradition",
          "Visit between 10 AM-4 PM for clear visibility",
          "Attend the anointing ceremony every 12 years"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Shravanabelagola+Gommateshwara"
      },
      {
        "id": "dest-4",
        "name": "Manjarabad Fort",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Bahubali_sravanabelagola_heritageplace.jpg/960px-Bahubali_sravanabelagola_heritageplace.jpg",
        "description": "This unique star-shaped fort built by Tipu Sultan offers panoramic views of Western Ghats. The strategic military structure features hidden tunnels and rainwater harvesting systems. Mist-covered mornings create an ethereal atmosphere around its geometric ramparts.",
        "type": "Historical Fort",
        "rating": 4.3,
        "travel": {
          "train": "Nearest station: Hassan Junction (5 km)",
          "cab": "2.5 hours from Bangalore via NH75"
        },
        "insiderTips": [
          "Carry binoculars for birdwatching",
          "Explore underground storage chambers",
          "Combine with Bisle Ghat viewpoint visit"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Manjarabad+Fort+Hassan"
      }
    ]
  },
  "haveri": {
    "id": "haveri",
    "name": "Haveri",
    "region": "North Karnataka",
    "tagline": "Where Heritage Meets Nature's Splendor",
    "heroImage": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80",
    "destinations": [
      {
        "id": "dest-1",
        "name": "Siddheshwara Temple",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Cardamom_dry.jpg/960px-Cardamom_dry.jpg",
        "description": "A magnificent 12th-century Chalukyan temple dedicated to Lord Shiva, adorned with intricate stone carvings and towering pillars. The serene atmosphere and ancient architecture offer a glimpse into Karnataka's rich cultural legacy. The temple's star-shaped design and spiritual aura make it a must-visit.",
        "type": "Temple",
        "rating": 4.5,
        "travel": {
          "train": "Nearest station: Haveri Junction (2 km)",
          "cab": "3-hour drive from Hubli or 6-hour drive from Bangalore"
        },
        "insiderTips": [
          "Attend evening aarti for a mystical experience",
          "Explore hidden carvings on the temple's outer walls",
          "Visit during Maha Shivaratri for vibrant festivities"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Siddheshwara+Temple+Haveri"
      },
      {
        "id": "dest-2",
        "name": "Galageshwara Temple",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Chaudayyadanapura_Mukteshwara_temple_11.jpg/960px-Chaudayyadanapura_Mukteshwara_temple_11.jpg",
        "description": "An architectural marvel from the Kalyana Chalukya period, this Shiva temple features a unique sandalwood-colored stone structure and beautifully preserved sculptures. The temple complex includes a sacred pond and lush surroundings that enhance its spiritual ambiance.",
        "type": "Temple",
        "rating": 4.4,
        "travel": {
          "train": "Nearest station: Haveri Junction (15 km)",
          "cab": "30-minute drive from Haveri town"
        },
        "insiderTips": [
          "Look for the rare three-faced Nandi statue",
          "Visit the adjacent Pushkarni pond for reflections",
          "Wear comfortable shoes for exploring the complex"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Galageshwara+Temple+Haveri"
      },
      {
        "id": "dest-3",
        "name": "Ranebennur Blackbuck Sanctuary",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Hampi_virupaksha_temple.jpg/960px-Hampi_virupaksha_temple.jpg",
        "description": "Spread across 119 sq km, this wildlife sanctuary is a haven for endangered blackbucks and over 200 bird species. The dry grassland ecosystem offers exceptional opportunities for wildlife photography and nature walks during winter months.",
        "type": "Wildlife Sanctuary",
        "rating": 4.6,
        "travel": {
          "train": "Nearest station: Ranebennur (5 km)",
          "cab": "2-hour drive from Hubli"
        },
        "insiderTips": [
          "Visit between October-March for best sightings",
          "Carry binoculars for birdwatching",
          "Join guided safari tours"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Ranebennur+Blackbuck+Sanctuary"
      },
      {
        "id": "dest-4",
        "name": "Kadaramandalagi Anjaneya Temple",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Chaudayyadanapura_Mukteshwara_temple_11.jpg/960px-Chaudayyadanapura_Mukteshwara_temple_11.jpg",
        "description": "This unique hilltop temple features a 16-foot monolithic statue of Lord Hanuman surrounded by panoramic views of rural Karnataka. The climb up the 300 steps rewards visitors with breathtaking sunsets and a profound sense of tranquility.",
        "type": "Temple",
        "rating": 4.3,
        "travel": {
          "train": "Nearest station: Haveri Junction (25 km)",
          "cab": "45-minute drive from Dharwad"
        },
        "insiderTips": [
          "Carry water for the stairway ascent",
          "Visit during sunrise for cool temperatures",
          "Explore nearby sunflower fields seasonally"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Kadaramandalagi+Anjaneya+Temple"
      }
    ]
  },
  "kalaburagi": {
    "id": "kalaburagi",
    "name": "Kalaburagi",
    "region": "North Karnataka",
    "tagline": "Where Heritage Meets Modernity",
    "heroImage": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80",
    "destinations": [
      {
        "id": "dest-1",
        "name": "Kalaburagi Fort",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Watch_towers_at_Gulbarga_Fort.JPG/960px-Watch_towers_at_Gulbarga_Fort.JPG",
        "description": "A majestic 14th-century fort showcasing Indo-Islamic architecture with massive gateways and intricate carvings. The towering walls offer panoramic views of the city. Its historical significance as a strategic military stronghold adds to its allure.",
        "type": "Fort",
        "rating": 4.5,
        "travel": {
          "train": "Nearest station: Kalaburagi Railway Station",
          "cab": "10-minute drive from Kalaburagi city center"
        },
        "insiderTips": [
          "Visit during early morning to avoid crowds and heat",
          "Explore the hidden underground chambers with a guide",
          "Don't miss the adjacent Jamia Masjid within the fort complex"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Kalaburagi+Fort"
      },
      {
        "id": "dest-2",
        "name": "Sharana Basaveshwara Temple",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Gettyedu-2008.78.51-Retouched.jpg/960px-Gettyedu-2008.78.51-Retouched.jpg",
        "description": "A stunning 12th-century temple dedicated to Saint Basaveshwara, featuring exquisite Chalukyan-style stone carvings. The spiritual ambiance is enhanced by rhythmic chants during daily rituals. The temple's ancient water tank adds to its serene atmosphere.",
        "type": "Temple",
        "rating": 4.6,
        "travel": {
          "train": "Kalaburagi Railway Station (8 km away)",
          "cab": "20-minute drive via Sedam Road"
        },
        "insiderTips": [
          "Attend the evening aarti for a magical experience",
          "Look for hidden animal motifs in the pillar carvings",
          "Combine your visit with nearby Gandhi Bazaar shopping"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Sharana+Basaveshwara+Temple"
      },
      {
        "id": "dest-3",
        "name": "Buddha Vihar",
        "image": "https://upload.wikimedia.org/wikipedia/commons/e/e3/Buddha_Vihar%2C_Kalaburagi.jpg",
        "description": "A serene Buddhist complex featuring a massive white marble Buddha statue surrounded by lush gardens. The peaceful meditation halls host spiritual retreats throughout the year. Its unique blend of modern architecture and traditional symbols creates a tranquil oasis.",
        "type": "Buddhist Shrine",
        "rating": 4.4,
        "travel": {
          "train": "Kalaburagi Junction (5 km away)",
          "cab": "15-minute ride via NH150"
        },
        "insiderTips": [
          "Join the free meditation sessions on weekends",
          "Visit during Buddha Purnima for special celebrations",
          "Explore the library with ancient Buddhist scriptures"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Kalaburagi+Buddha+Vihar"
      },
      {
        "id": "dest-4",
        "name": "Khwaja Bande Nawaz Dargah",
        "image": "https://upload.wikimedia.org/wikipedia/commons/7/70/Portrait_of_Bande_Nawaz%2C_a_Sufi_saint_from_India.jpg",
        "description": "A revered Sufi shrine housing the tomb of 14th-century saint Khwaja Bande Nawaz, known for its stunning Persian architecture and spiritual energy. The annual Urs festival transforms the complex into a vibrant cultural hub. The illuminated minarets create a magical nighttime spectacle.",
        "type": "Sufi Shrine",
        "rating": 4.7,
        "travel": {
          "train": "Kalaburagi Station (3 km away)",
          "cab": "Auto-rickshaw ride from city center"
        },
        "insiderTips": [
          "Experience the soulful qawwali performances after sunset",
          "Try the special sweetmeats at nearby street vendors",
          "Visit the adjacent museum showcasing ancient Islamic manuscripts"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Khwaja+Bande+Nawaz+Dargah"
      }
    ]
  },
  "kodagu": {
    "id": "kodagu",
    "name": "Kodagu",
    "region": "South Karnataka",
    "tagline": "Scotland of India - Land of Coffee & Misty Hills",
    "heroImage": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80",
    "destinations": [
      {
        "id": "dest-1",
        "name": "Abbey Falls",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Tadiandamol_Valley%2C_Western_Ghats.jpg/960px-Tadiandamol_Valley%2C_Western_Ghats.jpg",
        "description": "A majestic waterfall cascading through coffee plantations, surrounded by dense tropical foliage. The roar of water plunging 70 feet into rocky pools creates a mesmerizing spectacle. A hanging bridge offers perfect vantage points to feel the mist on your face.",
        "type": "Waterfall",
        "rating": 4.7,
        "travel": {
          "train": "Nearest station: Mysuru Junction (120 km)",
          "cab": "3 hours from Mysuru via Madikeri Road"
        },
        "insiderTips": [
          "Visit post-monsoon (Sep-Nov) for maximum water flow",
          "Wear non-slip shoes for slippery pathways",
          "Combine with nearby coffee estate tours"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Abbey+Falls+Kodagu"
      },
      {
        "id": "dest-2",
        "name": "Talacauvery",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Kathiyath_by_Kodava_Youth-26-10-2013-P_M_Muthanna_%286%29.jpg/960px-Kathiyath_by_Kodava_Youth-26-10-2013-P_M_Muthanna_%286%29.jpg",
        "description": "The sacred birthplace of River Cauvery, nestled in Brahmagiri Hills. A temple complex marks the spring where the river originates. Panoramic views from the 407-step climb reveal endless green valleys and spiritual tranquility.",
        "type": "Pilgrimage",
        "rating": 4.4,
        "travel": {
          "train": "Nearest station: Mysuru Junction (135 km)",
          "cab": "3.5 hours from Madikeri via Bhagamandala"
        },
        "insiderTips": [
          "Visit during Tula Sankramana festival for the sacred bubble phenomenon",
          "Start ascent early to avoid midday sun",
          "Respect photography restrictions in temple areas"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Talacauvery+Kodagu"
      },
      {
        "id": "dest-3",
        "name": "Raja's Seat",
        "image": "https://upload.wikimedia.org/wikipedia/commons/c/c6/Raja_seat_madikeri.JPG",
        "description": "A historic sunset viewpoint favored by Kodagu kings, offering 180-degree vistas of layered hills and emerald valleys. Manicured gardens with seasonal flowers frame the cliffside pavilion, while mist often creates ethereal morning landscapes.",
        "type": "Hill Station",
        "rating": 4.6,
        "travel": {
          "train": "Nearest station: Mysuru Junction (120 km)",
          "cab": "2.5 hours from Kushalnagar"
        },
        "insiderTips": [
          "Attend the musical fountain show at dusk",
          "Try local street snacks at nearby stalls",
          "Combine with Madikeri Fort visit (1 km away)"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Raja+Seat+Madikeri"
      },
      {
        "id": "dest-4",
        "name": "Dubare Elephant Camp",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Tadiandamol_Valley%2C_Western_Ghats.jpg/960px-Tadiandamol_Valley%2C_Western_Ghats.jpg",
        "description": "An immersive wildlife experience where visitors interact with rescued elephants. Participate in feeding sessions, learn about mahout training, and watch elephants bathe in the Cauvery River. Lush riverine forests create a natural sanctuary atmosphere.",
        "type": "Wildlife",
        "rating": 4.3,
        "travel": {
          "train": "Nearest station: Mysuru Junction (95 km)",
          "cab": "2 hours from Kushalnagar via NH275"
        },
        "insiderTips": [
          "Book elephant interaction slots in advance",
          "Carry change of clothes for river activities",
          "Avoid bright colors that might disturb elephants"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Dubare+Elephant+Camp"
      }
    ]
  },
  "kolar": {
    "id": "kolar",
    "name": "Kolar",
    "region": "South Karnataka",
    "tagline": "The Golden Land of Temples and Serene Landscapes",
    "heroImage": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80",
    "destinations": [
      {
        "id": "dest-1",
        "name": "Kolaramma Temple",
        "image": "https://upload.wikimedia.org/wikipedia/commons/2/20/View_from_the_rear_of_Someshwara_temple_at_Kolar.jpg",
        "description": "A historic temple dedicated to Goddess Kolaramma, dating back to the 11th century. Known for its intricate Dravidian architecture and spiritual significance. The temple's serene atmosphere and ancient inscriptions attract history enthusiasts.",
        "type": "Temple",
        "rating": 4.6,
        "travel": {
          "train": "Nearest station: Kolar Railway Station (1 km)",
          "cab": "1.5 hours from Bangalore via NH75"
        },
        "insiderTips": [
          "Visit during Navaratri for vibrant festivities.",
          "Wear traditional attire to blend with local customs.",
          "Explore the temple's underground chamber cautiously."
        ],
        "youtube": "https://www.youtube.com/results?search_query=Kolaramma+Temple+Kolar"
      },
      {
        "id": "dest-2",
        "name": "Antharagange",
        "image": "https://upload.wikimedia.org/wikipedia/commons/2/20/View_from_the_rear_of_Someshwara_temple_at_Kolar.jpg",
        "description": "A sacred mountain spring nestled in a cave, believed to originate from the mouth of a stone Nandi. The natural spring flows year-round, surrounded by rocky terrain. Popular for trekking and its mystical temple dedicated to Lord Shiva.",
        "type": "Mountain Spring",
        "rating": 4.4,
        "travel": {
          "train": "Nearest station: Kolar Railway Station (4 km)",
          "cab": "2 hours from Bangalore via NH75"
        },
        "insiderTips": [
          "Carry water and wear sturdy shoes for the rocky climb.",
          "Visit early morning to avoid crowds and heat.",
          "Explore the cave temple’s narrow passages carefully."
        ],
        "youtube": "https://www.youtube.com/results?search_query=Antharagange+Kolar"
      },
      {
        "id": "dest-3",
        "name": "Kotilingeshwara Temple",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Kotilingeshwara.JPG/960px-Kotilingeshwara.JPG",
        "description": "Renowned for housing over one million Shiva Lingas, including a colossal 108-foot-tall linga. Features a sprawling complex with shrines dedicated to multiple deities. A unique pilgrimage site offering a surreal spiritual experience.",
        "type": "Temple",
        "rating": 4.7,
        "travel": {
          "train": "Nearest station: Kolar Railway Station (35 km)",
          "cab": "2 hours 15 minutes from Bangalore via NH75"
        },
        "insiderTips": [
          "Visit during Maha Shivaratri for grand celebrations.",
          "Photography enthusiasts should capture the sunset backdrop.",
          "Donate a small linga to contribute to the temple’s collection."
        ],
        "youtube": "https://www.youtube.com/results?search_query=Kotilingeshwara+Temple+Kolar"
      },
      {
        "id": "dest-4",
        "name": "Kolar Betta",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Kolar_in_Karnataka_%28India%29.svg/960px-Kolar_in_Karnataka_%28India%29.svg.png",
        "description": "A picturesque hill offering panoramic views of Kolar’s countryside and lakes. Ideal for sunrise treks with moderate trails through boulders and shrubs. The summit features a small temple and tranquil spots for meditation.",
        "type": "Hill Station",
        "rating": 4.5,
        "travel": {
          "train": "Nearest station: Kolar Railway Station (6 km)",
          "cab": "1 hour 45 minutes from Bangalore via NH75"
        },
        "insiderTips": [
          "Start the trek before dawn for a mesmerizing sunrise.",
          "Carry sufficient water and light snacks.",
          "Opt for a guided trek if unfamiliar with the trail."
        ],
        "youtube": "https://www.youtube.com/results?search_query=Kolar+Betta+Trek"
      }
    ]
  },
  "koppal": {
    "id": "koppal",
    "name": "Koppal",
    "region": "North Karnataka",
    "tagline": "Land of Forts, History, and Breathtaking Landscapes",
    "heroImage": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80",
    "destinations": [
      {
        "id": "dest-1",
        "name": "Koppal Fort",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Koppal_Fort.jpg/960px-Koppal_Fort.jpg",
        "description": "Perched atop a granite hillock, Koppal Fort offers panoramic views of the surrounding plains. Built during the 14th century, this historic fortress features massive stone walls, secret passages, and ancient cannons. The sunset from the fort's watchtower paints the sky in fiery hues over the Tungabhadra basin.",
        "type": "Fort",
        "rating": 4.5,
        "travel": {
          "train": "Nearest station: Koppal Railway Station (3 km)",
          "cab": "2 hours from Hubli-Dharwad via NH67"
        },
        "insiderTips": [
          "Carry water and wear sturdy shoes for the steep climb",
          "Explore the hidden granary chambers within the fort walls",
          "Visit early morning to avoid afternoon heat"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Koppal+Fort"
      },
      {
        "id": "dest-2",
        "name": "Mahadeva Temple (Itagi)",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Rear_view_showing_lateral_entrances_of_the_Mahadeva_Temple_at_Itagi_in_the_Koppal_district.JPG/960px-Rear_view_showing_lateral_entrances_of_the_Mahadeva_Temple_at_Itagi_in_the_Koppal_district.JPG",
        "description": "A masterpiece of Chalukyan architecture, the 12th-century Mahadeva Temple boasts intricate stone carvings and a majestic Nandi statue. The temple's soapstone pillars feature detailed mythological scenes, while the sanctum houses a unique three-faced Shiva linga. Evening prayers accompanied by traditional percussion create a mystical atmosphere.",
        "type": "Temple",
        "rating": 4.7,
        "travel": {
          "train": "Koppal Station (30 km away)",
          "cab": "45-minute drive from Gadag city"
        },
        "insiderTips": [
          "Attend the annual Rathotsava festival in March",
          "Hire a local guide to understand symbolic carvings",
          "Try the temple's prasadam - sweet sesame balls"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Itagi+Mahadeva+Temple"
      },
      {
        "id": "dest-3",
        "name": "Kanaka Durga Temple",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Gopura_over_entrance_to_Kanakachalapathi_temple_at_Kanakagiri_in_the_Koppal_district.JPG/960px-Gopura_over_entrance_to_Kanakachalapathi_temple_at_Kanakagiri_in_the_Koppal_district.JPG",
        "description": "Nestled on a hillock near Kuknur, this 8th-century temple dedicated to Goddess Durga combines natural beauty with spiritual energy. The 500-step climb reveals carved dwarapalakas and a cave-like sanctum. Monsoon transforms the surrounding boulders into a lush green paradise with seasonal waterfalls.",
        "type": "Hill Temple",
        "rating": 4.4,
        "travel": {
          "train": "Hospet Junction (40 km away)",
          "cab": "1-hour drive from Hampi"
        },
        "insiderTips": [
          "Witness the spectacular Teppotsava float festival",
          "Look for natural Shiva linga formation in the rocks",
          "Combine visit with nearby Kuknur temples"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Kanaka+Durga+Koppal"
      },
      {
        "id": "dest-4",
        "name": "Kudalasangama",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Hampi_virupaksha_temple.jpg/960px-Hampi_virupaksha_temple.jpg",
        "description": "The sacred confluence of Krishna and Malaprabha rivers, this pilgrimage site is where saint Basavanna attained spiritual enlightenment. The 12th-century Sangameshwara temple stands amidst swirling waters, while the adjacent museum displays rare Veerashaiva inscriptions. The annual pilgrimage during Maha Shivaratri illuminates the riverbanks with lamps.",
        "type": "Pilgrimage Site",
        "rating": 4.6,
        "travel": {
          "train": "Nearest major station: Bagalkot (50 km)",
          "cab": "2-hour drive from Koppal town"
        },
        "insiderTips": [
          "Take a coracle ride during low water seasons",
          "Visit the Akka Nagamma shrine nearby",
          "Try jowar roti with locally grown onions"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Kudalasangama+Koppal"
      }
    ]
  },
  "mandya": {
    "id": "mandya",
    "name": "Mandya",
    "region": "South Karnataka",
    "tagline": "The Sugar Bowl of Karnataka - Where Rivers & Riches Flow",
    "heroImage": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80",
    "destinations": [
      {
        "id": "dest-1",
        "name": "Shivanasamudra Falls",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Bharachukki_Falls_%281%29.jpg/960px-Bharachukki_Falls_%281%29.jpg",
        "description": "Marvel at one of India's first hydroelectric projects and the thunderous twin waterfalls of Gaganachukki and Barachukki. The Kaveri River cascades dramatically over rocky cliffs, creating a misty spectacle surrounded by lush greenery. Ideal for nature photography and monsoon visits when the falls are at their mightiest.",
        "type": "Waterfall",
        "rating": 4.7,
        "travel": {
          "train": "Nearest station: Mysuru Junction (80 km)",
          "cab": "2 hours from Bangalore via Bengaluru-Mysuru Expressway"
        },
        "insiderTips": [
          "Visit the watchtower near Dargaah for panoramic views",
          "Wear water-resistant footwear for slippery rocks",
          "Combine with a trip to nearby ancient temples"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Shivanasamudra+Falls+Mandya"
      },
      {
        "id": "dest-2",
        "name": "Sri Ranganathaswamy Temple",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Sri_Ranganathaswami_Temple%2C_Srirangaptna.jpg/960px-Sri_Ranganathaswami_Temple%2C_Srirangaptna.jpg",
        "description": "A magnificent 9th-century Vaishnavite temple showcasing Hoysala and Vijayanagara architectural styles. The sanctum features a rare reclining Vishnu idol on Adishesha, with intricate carvings depicting Hindu epics. Evening prayers with traditional music create a deeply spiritual atmosphere.",
        "type": "Temple",
        "rating": 4.5,
        "travel": {
          "train": "Nearest station: Mandya Railway Station (25 km)",
          "cab": "1.5 hours from Mysuru via SH 33"
        },
        "insiderTips": [
          "Attend the Sahasranama Archana morning ritual",
          "Explore hidden carvings in the temple's basement",
          "Visit nearby Ranganathittu Bird Sanctuary"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Sri+Ranganathaswamy+Temple+Mandya"
      },
      {
        "id": "dest-3",
        "name": "Kokkare Bellur Bird Sanctuary",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/The_Shimsha_river_in_Maduur.jpg/960px-The_Shimsha_river_in_Maduur.jpg",
        "description": "A unique village-based sanctuary where spot-billed pelicans and painted storks nest harmoniously among tamarind trees. Witness the extraordinary coexistence of birds and locals who consider them sacred. Best visited November-March when migratory birds fill the skies.",
        "type": "Wildlife Sanctuary",
        "rating": 4.3,
        "travel": {
          "train": "Nearest station: Maddur (12 km)",
          "cab": "1.5 hours from Bangalore via NH 275"
        },
        "insiderTips": [
          "Carry binoculars for better bird watching",
          "Respect village customs during nesting season",
          "Try local jackfruit delicacies from stalls"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Kokkare+Bellur+Bird+Sanctuary"
      },
      {
        "id": "dest-4",
        "name": "Janapada Loka Folk Museum",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Yakshagana_artist%27s_mannequin_on_display_in_the_Janapada_Loka_%28Folk_art_museum%29.jpg/960px-Yakshagana_artist%27s_mannequin_on_display_in_the_Janapada_Loka_%28Folk_art_museum%29.jpg",
        "description": "An open-air museum preserving Karnataka's rural heritage through 5,000+ artifacts including folk art, puppetry tools, and agricultural implements. Interactive exhibits showcase traditional dance forms and craft demonstrations. The landscaped gardens feature life-sized village scene installations.",
        "type": "Cultural Museum",
        "rating": 4.2,
        "travel": {
          "train": "Nearest station: Mandya (15 km)",
          "cab": "1.5 hours from Mysuru via SH 33"
        },
        "insiderTips": [
          "Attend weekend folk performances",
          "Check the onsite handicrafts shop for souvenirs",
          "Combine with Ramanagara silk farms en route"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Janapada+Loka+Mandya"
      }
    ]
  },
  "mysuru": {
    "id": "mysuru",
    "name": "Mysuru",
    "region": "South Karnataka",
    "tagline": "The City of Palaces & Cultural Capital of Karnataka",
    "heroImage": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80",
    "destinations": [
      {
        "id": "dest-1",
        "name": "Mysuru Palace",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Mysore_Palace_Morning.jpg/960px-Mysore_Palace_Morning.jpg",
        "description": "A breathtaking Indo-Saracenic architectural marvel adorned with intricate carvings, stained glass, and grand domes. The palace illuminates with 97,000 lights during Sunday evenings and festivals. Its Durbar Hall features exquisite peacock-themed motifs and Belgian stained-glass ceilings.",
        "type": "Palace",
        "rating": 4.8,
        "travel": {
          "train": "Nearest station: Mysuru Junction (3 km)",
          "cab": "2.5 hours from Bangalore via Mysore Road"
        },
        "insiderTips": [
          "Visit during Dasara festival for grand processions",
          "Attend the evening lighting for magical views",
          "Remove footwear before entering palace interiors"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Mysuru+Palace"
      },
      {
        "id": "dest-2",
        "name": "Chamundi Hill",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/J.C.Nagar_Welcome_Board_to_Chamundi_Hills.jpg/960px-J.C.Nagar_Welcome_Board_to_Chamundi_Hills.jpg",
        "description": "A sacred hill offering panoramic city views, crowned by the Chamundeshwari Temple dedicated to Goddess Durga. Climb 1,000 steps flanked by a giant Nandi statue and carved pillars. The summit provides stunning sunset vistas over Mysuru's skyline.",
        "type": "Hill Temple",
        "rating": 4.6,
        "travel": {
          "train": "Nearest station: Mysuru Junction (13 km)",
          "cab": "30 minutes from Mysuru city center"
        },
        "insiderTips": [
          "Wear comfortable shoes for the steep climb",
          "Try coconut water from hilltop vendors",
          "Visit early morning to avoid crowds"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Chamundi+Hill+Mysuru"
      },
      {
        "id": "dest-3",
        "name": "Brindavan Gardens",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Brindavan_Gardens.JPG/960px-Brindavan_Gardens.JPG",
        "description": "Iconic terraced gardens with musical fountain shows, set below Krishnarajasagara Dam. Symmetrical pathways wind through vibrant flower beds and ornamental shrubs. The evening light-and-sound fountain dance synchronized to classical music creates a mesmerizing spectacle.",
        "type": "Gardens",
        "rating": 4.4,
        "travel": {
          "train": "Nearest station: Mandya (25 km)",
          "cab": "45 minutes from Mysuru city"
        },
        "insiderTips": [
          "Arrive before 6:30 PM for fountain show seats",
          "Combine with KRS Dam visit",
          "Avoid weekends for quieter experience"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Brindavan+Gardens+Mysuru"
      },
      {
        "id": "dest-4",
        "name": "Somnathpur Temple",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/13th_century_Keshava_Hindu_temple_site.jpg/960px-13th_century_Keshava_Hindu_temple_site.jpg",
        "description": "A 13th-century Hoysala architectural gem with star-shaped platform and intricate soapstone carvings depicting Hindu epics. The trikuta temple features three sanctums with exquisite sculptures of deities, dancers, and mythical creatures in perfect symmetry.",
        "type": "Historical Temple",
        "rating": 4.7,
        "travel": {
          "train": "Nearest station: Mysuru Junction (35 km)",
          "cab": "1 hour drive via Bannur Road"
        },
        "insiderTips": [
          "Hire a guide to understand carvings",
          "Morning light for photography",
          "Check opening days for rituals"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Somnathpur+Temple+Mysuru"
      }
    ]
  },
  "raichur": {
    "id": "raichur",
    "name": "Raichur",
    "region": "North Karnataka",
    "tagline": "Where History Meets Natural Splendor",
    "heroImage": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80",
    "destinations": [
      {
        "id": "dest-1",
        "name": "Raichur Fort",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Lake_Aam_Talab%2C_Raichur.jpg/960px-Lake_Aam_Talab%2C_Raichur.jpg",
        "description": "A majestic 13th-century fort showcasing Indo-Islamic architecture with massive stone walls and intricate carvings. Offers panoramic views of the city and Krishna River valley. Houses ancient cannons, royal chambers, and Persian inscriptions.",
        "type": "Historical Fort",
        "rating": 4.5,
        "travel": {
          "train": "Nearest station: Raichur Junction",
          "cab": "3 hours from Hyderabad via NH44"
        },
        "insiderTips": [
          "Climb the watchtower at sunset for breathtaking views",
          "Wear sturdy shoes for exploring rocky pathways",
          "Hire a local guide to decode historical inscriptions"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Raichur+Fort"
      },
      {
        "id": "dest-2",
        "name": "Jaladurga Fort",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Raichur_Fort_1.jpg/960px-Raichur_Fort_1.jpg",
        "description": "An impregnable island fortress in the Krishna River surrounded by rugged terrain. Features medieval military architecture with secret tunnels and water reservoirs. Accessible via boat during monsoon season.",
        "type": "Island Fort",
        "rating": 4.3,
        "travel": {
          "train": "Nearest station: Raichur Junction",
          "cab": "1.5-hour drive from Raichur city"
        },
        "insiderTips": [
          "Visit between August-October for boat access",
          "Carry binoculars to spot river wildlife",
          "Explore the ancient granary structures"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Jaladurga+Fort"
      },
      {
        "id": "dest-3",
        "name": "Markandeshwara Temple",
        "image": "https://images.unsplash.com/photo-1542281286-9e0a16bb7366?w=600&q=80",
        "description": "A magnificent 9th-century Chalukyan temple dedicated to Lord Shiva, famous for its star-shaped architecture and detailed stone sculptures. Features a unique underground sanctum and musical pillars.",
        "type": "Temple",
        "rating": 4.4,
        "travel": {
          "train": "Nearest station: Raichur Junction",
          "cab": "20-minute drive from Raichur city center"
        },
        "insiderTips": [
          "Attend evening aarti for spiritual ambiance",
          "Look for hidden carvings of mythological scenes",
          "Combine visit with nearby Ek Minar Mosque"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Markandeshwara+Temple+Raichur"
      },
      {
        "id": "dest-4",
        "name": "Aam Talab Lake",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Salim_Ali_Lake.jpg/960px-Salim_Ali_Lake.jpg",
        "description": "A serene artificial lake built during Bahmani rule, surrounded by lush gardens and historical structures. Popular for sunset boat rides and birdwatching. Features a unique medieval water filtration system.",
        "type": "Lake",
        "rating": 4,
        "travel": {
          "train": "Nearest station: Raichur Junction",
          "cab": "10-minute drive from Raichur Fort"
        },
        "insiderTips": [
          "Try local street food at lakeside stalls",
          "Visit during winter for migratory birds",
          "Explore the ancient sluice gate system"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Aam+Talab+Lake+Raichur"
      }
    ]
  },
  "ramanagara": {
    "id": "ramanagara",
    "name": "Ramanagara",
    "region": "South Karnataka",
    "tagline": "The Silk and Scenic Hills of Karnataka",
    "heroImage": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80",
    "destinations": [
      {
        "id": "dest-1",
        "name": "Ramadevara Betta",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Ramadevarabetta.jpg/960px-Ramadevarabetta.jpg",
        "description": "Ramadevara Betta is a stunning hilltop destination offering panoramic views of Ramanagara's rugged landscape. Known for its ancient temple dedicated to Lord Rama, it's a paradise for trekkers and nature lovers. The serene atmosphere and vibrant sunsets make it a perfect weekend escape.",
        "type": "Hill Station & Temple",
        "rating": 4.7,
        "travel": {
          "train": "Nearest station: Ramanagara Junction",
          "cab": "1.5 hours from Bangalore via NH948"
        },
        "insiderTips": [
          "Visit early morning to avoid crowds and heat",
          "Carry water and wear sturdy shoes for the climb",
          "Capture sunset views from the hill's western slope"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Ramadevara+Betta+Ramanagara"
      },
      {
        "id": "dest-2",
        "name": "Janapada Loka Folk Museum",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Yakshagana_artist%27s_mannequin_on_display_in_the_Janapada_Loka_%28Folk_art_museum%29.jpg/960px-Yakshagana_artist%27s_mannequin_on_display_in_the_Janapada_Loka_%28Folk_art_museum%29.jpg",
        "description": "A cultural gem showcasing Karnataka's rich folk traditions through artifacts, sculptures, and live performances. Spread over 15 acres, the museum features rural art, musical instruments, and interactive exhibits. Ideal for history buffs and families seeking a glimpse into local heritage.",
        "type": "Cultural Museum",
        "rating": 4.3,
        "travel": {
          "train": "Nearest station: Ramanagara Junction",
          "cab": "20 minutes from Ramanagara town"
        },
        "insiderTips": [
          "Attend weekend folk dance performances",
          "Explore the outdoor sculpture garden",
          "Check the schedule for seasonal festivals"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Janapada+Loka+Ramanagara"
      },
      {
        "id": "dest-3",
        "name": "Savandurga Hill",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Savandurga_Hill_02.jpg/960px-Savandurga_Hill_02.jpg",
        "description": "Asia's largest monolith, Savandurga Hill, offers thrilling trekking trails through dramatic boulder formations. The summit rewards adventurers with breathtaking views of the Arkavathi River and surrounding forests. A favorite spot for rock climbers and sunset enthusiasts.",
        "type": "Hill & Adventure",
        "rating": 4.8,
        "travel": {
          "train": "Nearest station: Bangalore City Junction",
          "cab": "1 hour 45 minutes from Bangalore"
        },
        "insiderTips": [
          "Start the trek before sunrise for cooler temperatures",
          "Hire local guides for lesser-known routes",
          "Camp overnight at the base for stargazing"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Savandurga+Hill+Trek"
      },
      {
        "id": "dest-4",
        "name": "Mekedatu and Sangama",
        "image": "https://upload.wikimedia.org/wikipedia/commons/8/84/Mekedat.jpg",
        "description": "Witness the magical confluence of Arkavathi and Kaveri rivers at Sangama, followed by Mekedatu's narrow gorge where the river squeezes through towering rocks. The rugged terrain and turquoise waters create a surreal landscape perfect for nature photography.",
        "type": "Nature & Adventure",
        "rating": 4.6,
        "travel": {
          "train": "Nearest station: Ramanagara Junction",
          "cab": "2 hours from Bangalore via Kanakapura Road"
        },
        "insiderTips": [
          "Visit post-monsoon for dramatic water flows",
          "Wear non-slip shoes for rocky paths",
          "Pack snacks as food options are limited"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Mekedatu+Sangama+Ramanagara"
      }
    ]
  },
  "shivamogga": {
    "id": "shivamogga",
    "name": "Shivamogga",
    "region": "South Karnataka",
    "tagline": "The Land of Serene Waterfalls and Lush Greenery",
    "heroImage": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80",
    "destinations": [
      {
        "id": "dest-1",
        "name": "Jog Falls",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Jog_Falls_05092016.jpg/960px-Jog_Falls_05092016.jpg",
        "description": "Jog Falls, India's second-highest plunge waterfall, cascades dramatically from a height of 253 meters. Surrounded by dense forests, it transforms into a thunderous spectacle during monsoons and splits into four distinct streams. The viewpoint offers breathtaking vistas, especially at sunrise when rainbows dance in the mist.",
        "type": "Waterfall",
        "rating": 4.8,
        "travel": {
          "train": "Nearest station: Shivamogga Junction (20 km)",
          "cab": "4 hours from Bangalore via NH75"
        },
        "insiderTips": [
          "Visit between August-December for maximum water flow",
          "Carry raincoats as mist drenches visitors",
          "Trek down 1,400 steps to the base for a closer view"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Jog+Falls+Shivamogga"
      },
      {
        "id": "dest-2",
        "name": "Kodachadri Peak",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Kodachadri.JPG/960px-Kodachadri.JPG",
        "description": "Kodachadri's emerald peaks rise 1,343 meters above sea level, offering panoramic view of the Western Ghats. The trek through tropical forests leads to ancient Mookambika Temple and a natural rock formation called Sarvajna Peetha. Sunset here paints the sky in fiery hues, making it a photographer's paradise.",
        "type": "Hill Station",
        "rating": 4.6,
        "travel": {
          "train": "Nearest station: Shimoga (95 km)",
          "cab": "3 hours from Udupi via Agumbe Ghat"
        },
        "insiderTips": [
          "Hire local jeeps for the final 4km steep ascent",
          "Carry water and energy snacks for the 14km trek",
          "Combine with a visit to nearby Hidlumane Falls"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Kodachadri+Peak+Shivamogga"
      },
      {
        "id": "dest-3",
        "name": "Tyavarekoppa Lion and Tiger Safari",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Keladi_%26_Ikkeri_temple%2C_Sagara.jpg/960px-Keladi_%26_Ikkeri_temple%2C_Sagara.jpg",
        "description": "This wildlife sanctuary offers thrilling open-jeep safaris through 350 acres of dry deciduous forest. Spot majestic Asiatic lions, Bengal tigers, and deer species in near-natural habitats. The park's conservation efforts make it an educational ecotourism destination for wildlife enthusiasts.",
        "type": "Wildlife Sanctuary",
        "rating": 4.3,
        "travel": {
          "train": "Nearest station: Shivamogga (10 km)",
          "cab": "30 minutes from Shivamogga city center"
        },
        "insiderTips": [
          "Book morning slots for better animal sightings",
          "Carry binoculars for birdwatching",
          "Combine with nearby Mandagadde Bird Sanctuary visit"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Tyavarekoppa+Safari+Shivamogga"
      },
      {
        "id": "dest-4",
        "name": "Sakrebayalu Elephant Camp",
        "image": "https://images.unsplash.com/photo-1542281286-9e0a16bb7366?w=600&q=80",
        "description": "Watch rescued elephants bathe and feed in the Tunga River at this unique rehabilitation center. Visitors can observe mahouts training pachyderms through positive reinforcement techniques. The morning feeding sessions offer magical photo opportunities with these gentle giants.",
        "type": "Wildlife Experience",
        "rating": 4.4,
        "travel": {
          "train": "Nearest station: Shivamogga (14 km)",
          "cab": "45 minutes from Jog Falls via NH69"
        },
        "insiderTips": [
          "Arrive by 8:30 AM for bathing rituals",
          "Don't miss elephant feeding sessions",
          "Wear quick-dry clothes for riverside access"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Sakrebayalu+Elephant+Camp+Shivamogga"
      }
    ]
  },
  "tumkur": {
    "id": "tumkur",
    "name": "Tumakuru",
    "region": "South Karnataka",
    "tagline": "The Land of Coconut Groves and Heritage",
    "heroImage": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80",
    "destinations": [
      {
        "id": "dest-1",
        "name": "Devarayana Durga",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Yoga_Narasimha_Temple_Devarayanadurga.JPG/960px-Yoga_Narasimha_Temple_Devarayanadurga.JPG",
        "description": "A serene hilltop temple complex dedicated to Lord Narasimha, surrounded by lush forests and natural springs. The winding trek offers panoramic views of the Tumakuru countryside. Ancient carvings and peaceful ashrams add spiritual charm to this ecological haven.",
        "type": "Temple",
        "rating": 4.6,
        "travel": {
          "train": "Nearest station: Tumakuru Junction (40 km)",
          "cab": "2.5 hours from Bangalore via NH48"
        },
        "insiderTips": [
          "Visit during monsoon for spectacular greenery and waterfalls",
          "Wear sturdy shoes for the 30-minute climb to the hilltop",
          "Explore Bhoga Narasimha temple caves en route"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Devarayana+Durga+Tumakuru"
      },
      {
        "id": "dest-2",
        "name": "Siddaganga Mutt",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Basavanna.png/960px-Basavanna.png",
        "description": "A revered spiritual center famous for its free education system and daily feeding of thousands of devotees. The 600-year-old mutt features intricate Vijayanagara-style temples and a museum preserving ancient manuscripts. The tranquil campus reflects Karnataka's cultural philanthropy.",
        "type": "Pilgrimage",
        "rating": 4.7,
        "travel": {
          "train": "Nearest station: Tumakuru Junction (5 km)",
          "cab": "Easily accessible from Tumakuru city center"
        },
        "insiderTips": [
          "Attend the morning pooja for a soulful experience",
          "Visit the Vidyapeetha museum of traditional arts",
          "Respect dress codes in temple areas"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Siddaganga+Mutt+Tumakuru"
      },
      {
        "id": "dest-3",
        "name": "Pavagada Fort",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/Shivagange_near_bengaluru.jpg/960px-Shivagange_near_bengaluru.jpg",
        "description": "A 14th-century hill fortress offering breathtaking views of the arid landscape from its strategic vantage point. The ruins feature ancient granaries, watchtowers, and temples blending Hindu-Muslim architecture. Sunset here paints the stone structures in golden hues.",
        "type": "Historical Fort",
        "rating": 4.3,
        "travel": {
          "train": "Nearest station: Sira (60 km)",
          "cab": "3-hour drive from Tumakuru via NH150A"
        },
        "insiderTips": [
          "Carry water and sun protection for the exploration",
          "Hire local guides to understand hidden passages",
          "Best visited October-February for cooler weather"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Pavagada+Fort+Tumakuru"
      },
      {
        "id": "dest-4",
        "name": "Madhugiri Betta",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/Shivagange_near_bengaluru.jpg/960px-Shivagange_near_bengaluru.jpg",
        "description": "Asia's second-largest monolith, offering an adventurous trek to a 17th-century hill fort. The challenging climb rewards hikers with 360-degree views of sunflower fields and granite landscapes. Ruined gateways and fort walls narrate tales of Maratha warrior history.",
        "type": "Trekking",
        "rating": 4.8,
        "travel": {
          "train": "Nearest station: Koratagere (25 km)",
          "cab": "2-hour drive from Bangalore via NH48"
        },
        "insiderTips": [
          "Start trekking before sunrise to avoid midday heat",
          "Wear proper grip shoes for steep rock sections",
          "Carry sufficient water - no shops en route"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Madhugiri+Betta+Trek"
      }
    ]
  },
  "udupi": {
    "id": "udupi",
    "name": "Udupi",
    "region": "Coastal",
    "tagline": "The Temple Town with Pristine Beaches",
    "heroImage": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80",
    "destinations": [
      {
        "id": "dest-1",
        "name": "Malpe Beach",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Malpe_Beach_2.jpg/960px-Malpe_Beach_2.jpg",
        "description": "Malpe Beach is a serene stretch of golden sands fringed by coconut palms, offering thrilling water sports and tranquil sunset views. The iconic St. Mary's Island visible offshore adds geological wonder to this coastal paradise. Local shacks serve fresh seafood while fishermen mend colorful nets along the shore.",
        "type": "Beach",
        "rating": 4.7,
        "travel": {
          "train": "Nearest station: Udupi Railway Station (4 km)",
          "cab": "6 km from Udupi town via NH66"
        },
        "insiderTips": [
          "Take a boat ride to the nearby St. Mary's Island at sunrise",
          "Try the spicy kane fry (ladyfish) at beachside eateries",
          "Visit the hidden Krishna Mutt fishing harbor for photogenic boat clusters"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Malpe+Beach+Udupi"
      },
      {
        "id": "dest-2",
        "name": "St. Mary's Island",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/DR0085DSC_1767.jpg/960px-DR0085DSC_1767.jpg",
        "description": "This geological marvel features rare hexagonal basalt rock formations formed by volcanic activity 88 million years ago. The island's white sand beaches and crystal-clear waters create a tropical paradise atmosphere. Accessible only by boat, it offers a perfect day-trip for nature enthusiasts and photographers.",
        "type": "Island",
        "rating": 4.8,
        "travel": {
          "train": "Nearest station: Udupi Railway Station (6 km)",
          "cab": "8 km from Udupi to Malpe Harbor + 20-min boat ride"
        },
        "insiderTips": [
          "Carry cash for boat tickets as digital payments may not work",
          "Visit during low tide to see more rock formations",
          "Wear sturdy shoes for walking on uneven basalt rocks"
        ],
        "youtube": "https://www.youtube.com/results?search_query=St+Marys+Island+Udupi"
      },
      {
        "id": "dest-3",
        "name": "Sri Krishna Temple",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Udupi_Sri_Krishna_Matha_Temple.jpg/960px-Udupi_Sri_Krishna_Matha_Temple.jpg",
        "description": "The 13th-century Sri Krishna Temple is Udupi's spiritual heart, famous for its unique deity placement and intricate carvings. The temple's 'kanakana kindi' - a small window through which devotees view the idol - adds mystical charm to its Dravidian architecture. Evening lamp rituals accompanied by devotional songs create a magical atmosphere.",
        "type": "Temple",
        "rating": 4.6,
        "travel": {
          "train": "Nearest station: Udupi Railway Station (2 km)",
          "cab": "Located in Udupi city center"
        },
        "insiderTips": [
          "Attend the early morning 'Nirmalya' ritual for special darshan",
          "Try the temple's iconic ghee-laden prasadam meals",
          "Visit the adjacent Chandramouleshwara Temple's silver chariot"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Sri+Krishna+Temple+Udupi"
      },
      {
        "id": "dest-4",
        "name": "Kundadri Hills",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Kundadri_Jain_Temple.jpg/960px-Kundadri_Jain_Temple.jpg",
        "description": "This monolithic hill fortress offers panoramic views of the Western Ghats, with winding roads cutting through dense forests. The 17th-century Jain temple atop the hill adds historical significance to its natural beauty. Mist-covered peaks during monsoon transform it into a surreal landscape perfect for adventure seekers.",
        "type": "Hill Station",
        "rating": 4.4,
        "travel": {
          "train": "Nearest station: Kundapura Railway Station (25 km)",
          "cab": "45 km from Udupi via Agumbe Road"
        },
        "insiderTips": [
          "Hire a local jeep for the final steep ascent",
          "Carry rain gear if visiting June-September",
          "Look for rare medicinal plants along forest trails"
        ],
        "youtube": "https://www.youtube.com/results?search_query=Kundadri+Hills+Udupi"
      }
    ]
  }
};

module.exports = { districts };