const express = require('express');
const {
  getFaqs,
  createFaq,
  updateFaq,
  deleteFaq,
} = require('../controllers/faqController');
const { requireAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getFaqs);
router.post('/', requireAdmin, createFaq);
router.put('/:id', requireAdmin, updateFaq);
router.delete('/:id', requireAdmin, deleteFaq);

module.exports = router;
