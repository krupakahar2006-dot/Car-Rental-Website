const express = require('express');
const { getSubscribers, subscribeNewsletter } = require('../controllers/newsletterController');

const router = express.Router();

router.get('/', getSubscribers);
router.post('/', subscribeNewsletter);

module.exports = router;
