const express = require('express');
const { getAllUsers, updateUserByAdmin } = require('../controllers/authController');
const { requireAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', requireAdmin, getAllUsers);
router.put('/:id', requireAdmin, updateUserByAdmin);

module.exports = router;
