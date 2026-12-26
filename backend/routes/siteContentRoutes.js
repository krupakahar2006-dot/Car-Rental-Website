const express = require('express');
const { getSiteContent, updateSiteContent } = require('../controllers/siteContentController');
const { requireAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getSiteContent);
router.put('/', requireAdmin, updateSiteContent);

module.exports = router;
