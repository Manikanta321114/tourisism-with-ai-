const express = require('express');
const router = express.Router();
const { districts } = require('../data/districts');
const NodeCache = require('node-cache');
const cache = new NodeCache({ stdTTL: 3600 });

// GET /api/districts — All districts summary
router.get('/', (req, res) => {
  const cached = cache.get('all_districts');
  if (cached) return res.json(cached);

  const summary = Object.values(districts).map(d => ({
    id: d.id,
    name: d.name,
    region: d.region,
    tagline: d.tagline,
    coordinates: d.coordinates,
    heroImage: d.heroImage,
    destinationCount: d.destinations.length,
    bestMonths: d.bestMonths,
    population: d.population
  }));

  cache.set('all_districts', summary);
  res.json({ success: true, count: summary.length, data: summary });
});

// GET /api/districts/:id — Single district with all destinations
router.get('/:id', (req, res) => {
  const { id } = req.params;
  const cacheKey = `district_${id}`;
  const cached = cache.get(cacheKey);
  if (cached) return res.json(cached);

  const district = districts[id];
  if (!district) {
    return res.status(404).json({
      success: false,
      message: `District "${id}" not found. Available districts: ${Object.keys(districts).join(', ')}`
    });
  }

  cache.set(cacheKey, { success: true, data: district });
  res.json({ success: true, data: district });
});

// GET /api/districts/:id/destinations — List destinations
router.get('/:id/destinations', (req, res) => {
  const { id } = req.params;
  const district = districts[id];

  if (!district) {
    return res.status(404).json({ success: false, message: 'District not found' });
  }

  const { category, tag, minRating } = req.query;
  let results = [...district.destinations];

  if (category) results = results.filter(d => d.category.toLowerCase().includes(category.toLowerCase()));
  if (tag) results = results.filter(d => d.tags?.includes(tag.toLowerCase()));
  if (minRating) results = results.filter(d => d.rating >= parseFloat(minRating));

  res.json({ success: true, district: district.name, count: results.length, data: results });
});

// GET /api/districts/:id/destinations/:destId — Single destination
router.get('/:id/destinations/:destId', (req, res) => {
  const { id, destId } = req.params;
  const district = districts[id];

  if (!district) return res.status(404).json({ success: false, message: 'District not found' });

  const dest = district.destinations.find(d => d.id === destId);
  if (!dest) return res.status(404).json({ success: false, message: 'Destination not found' });

  res.json({ success: true, district: district.name, data: dest });
});

// GET /api/districts/search?q=keyword — Search across all districts
router.get('/search/query', (req, res) => {
  const { q, region, tag } = req.query;
  if (!q && !region && !tag) {
    return res.status(400).json({ success: false, message: 'Provide at least one search parameter: q, region, or tag' });
  }

  const results = [];
  Object.values(districts).forEach(district => {
    if (region && !district.region.toLowerCase().includes(region.toLowerCase())) return;

    district.destinations.forEach(dest => {
      let matches = true;
      if (q) {
        const searchText = `${dest.name} ${dest.description} ${dest.type} ${dest.tags?.join(' ')}`.toLowerCase();
        matches = searchText.includes(q.toLowerCase());
      }
      if (tag && !dest.tags?.includes(tag.toLowerCase())) matches = false;
      if (matches) results.push({ ...dest, districtId: district.id, districtName: district.name });
    });
  });

  res.json({ success: true, query: { q, region, tag }, count: results.length, data: results });
});

module.exports = router;
