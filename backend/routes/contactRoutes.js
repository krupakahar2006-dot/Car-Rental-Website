const express = require('express');
const { getContacts, submitContact } = require('../controllers/contactController');

const router = express.Router();

router.get('/', getContacts);
router.post('/', submitContact);

module.exports = router;
