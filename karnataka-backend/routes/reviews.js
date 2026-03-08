const express = require('express');
const router = express.Router();

// In-memory store (replace with a real DB like PostgreSQL/MongoDB in production)
let reviews = [
  { id: 1, destinationId: 'hampi', districtId: 'ballari', user: 'Priya K.', rating: 5, comment: 'Absolutely surreal experience. The boulder landscape is unlike anything I have seen. Rent a bicycle and spend 2 full days!', date: '2024-12-15', helpful: 42 },
  { id: 2, destinationId: 'abbey-falls', districtId: 'kodagu', user: 'Arjun M.', rating: 4, comment: 'Stunning in the monsoon! The coffee plantation walk nearby is a bonus. Steps are slippery so wear good shoes.', date: '2024-11-28', helpful: 18 },
  { id: 3, destinationId: 'mysore-palace', districtId: 'mysuru', user: 'Sneha R.', rating: 5, comment: 'The Sunday light show is jaw-dropping. 97,000 bulbs! Book tickets online to avoid queues.', date: '2025-01-10', helpful: 67 },
  { id: 4, destinationId: 'jog-falls', districtId: 'shivamogga', user: 'Rohan V.', rating: 5, comment: 'Went in August — the falls were roaring! Got completely drenched from the mist even at the viewpoint.', date: '2024-08-20', helpful: 31 },
  { id: 5, destinationId: 'mullayanagiri', districtId: 'chikmagalur', user: 'Kavya S.', rating: 4, comment: 'Early morning trek for the sunrise is totally worth it. Carry warm clothes — gets very cold at the top!', date: '2025-02-05', helpful: 24 },
];

let nextId = 6;

// Passport data (in-memory, keyed by session/user IP)
const passports = {};

// GET /api/reviews/:destinationId — Get reviews for a destination
router.get('/:destinationId', (req, res) => {
  const { destinationId } = req.params;
  const { sortBy = 'date', limit = 20 } = req.query;

  let destReviews = reviews.filter(r => r.destinationId === destinationId);

  if (sortBy === 'rating') destReviews.sort((a, b) => b.rating - a.rating);
  else if (sortBy === 'helpful') destReviews.sort((a, b) => b.helpful - a.helpful);
  else destReviews.sort((a, b) => new Date(b.date) - new Date(a.date));

  const avgRating = destReviews.length > 0
    ? (destReviews.reduce((sum, r) => sum + r.rating, 0) / destReviews.length).toFixed(1)
    : null;

  res.json({
    success: true,
    destinationId,
    totalReviews: destReviews.length,
    averageRating: avgRating ? parseFloat(avgRating) : null,
    ratingDistribution: [5,4,3,2,1].reduce((acc, r) => {
      acc[r] = destReviews.filter(rev => rev.rating === r).length;
      return acc;
    }, {}),
    data: destReviews.slice(0, parseInt(limit))
  });
});

// POST /api/reviews — Submit a review
router.post('/', (req, res) => {
  const { destinationId, districtId, user, rating, comment } = req.body;

  if (!destinationId || !rating || !comment) {
    return res.status(400).json({ success: false, message: 'destinationId, rating, and comment are required' });
  }

  if (rating < 1 || rating > 5) {
    return res.status(400).json({ success: false, message: 'Rating must be between 1 and 5' });
  }

  if (comment.length < 10 || comment.length > 500) {
    return res.status(400).json({ success: false, message: 'Comment must be between 10 and 500 characters' });
  }

  const newReview = {
    id: nextId++,
    destinationId,
    districtId: districtId || 'unknown',
    user: user || 'Anonymous Traveler',
    rating: parseInt(rating),
    comment: comment.trim(),
    date: new Date().toISOString().split('T')[0],
    helpful: 0
  };

  reviews.unshift(newReview);

  res.status(201).json({ success: true, message: 'Review submitted successfully!', data: newReview });
});

// POST /api/reviews/:id/helpful — Mark review as helpful
router.post('/:id/helpful', (req, res) => {
  const review = reviews.find(r => r.id === parseInt(req.params.id));
  if (!review) return res.status(404).json({ success: false, message: 'Review not found' });

  review.helpful++;
  res.json({ success: true, helpful: review.helpful });
});

module.exports = router;
