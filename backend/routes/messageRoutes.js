const express = require('express');
const { getContacts, submitContact, deleteMessage } = require('../controllers/contactController');
const { requireAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', requireAdmin, getContacts);
router.post('/', submitContact);
router.delete('/:id', requireAdmin, deleteMessage);

module.exports = router;
