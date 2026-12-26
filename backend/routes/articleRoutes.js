const express = require('express');
const {
  getArticles,
  getArticleById,
  createArticle,
  updateArticle,
  deleteArticle,
} = require('../controllers/articleController');
const { requireAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getArticles);
router.get('/:id', getArticleById);
router.post('/', requireAdmin, createArticle);
router.put('/:id', requireAdmin, updateArticle);
router.delete('/:id', requireAdmin, deleteArticle);

module.exports = router;
