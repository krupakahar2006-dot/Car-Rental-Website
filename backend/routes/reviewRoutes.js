const express = require('express');
const {
  getReviews,
  createReview,
  updateReview,
  deleteReview,
} = require('../controllers/reviewController');
const { requireAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getReviews);
router.post('/', requireAdmin, createReview);
router.put('/:id', requireAdmin, updateReview);
router.delete('/:id', requireAdmin, deleteReview);

module.exports = router;
