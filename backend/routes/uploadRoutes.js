const express = require('express');
const fs = require('fs');
const path = require('path');
const multer = require('multer');
const { requireAdmin } = require('../middleware/authMiddleware');

const router = express.Router();
const ALLOWED_FOLDERS = new Set(['cars', 'articles', 'reviews']);
const ALLOWED_EXTS = new Set(['.webp', '.jpg', '.jpeg', '.png']);
const UPLOADS_ROOT = path.join(__dirname, '..', 'uploads');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const folder = req.params.folder;
    if (!ALLOWED_FOLDERS.has(folder)) {
      return cb(new Error('Invalid upload folder. Allowed: cars, articles, reviews.'));
    }
    const targetDir = path.join(UPLOADS_ROOT, folder);
    fs.mkdirSync(targetDir, { recursive: true });
    return cb(null, targetDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase() || '.webp';
    const base = path
      .basename(file.originalname || 'image', ext)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 40) || 'image';
    cb(null, `${base}-${Date.now()}${ext}`);
  },
});

const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname || '').toLowerCase();
  if (!ALLOWED_EXTS.has(ext)) {
    return cb(new Error('Only .webp, .jpg, .jpeg, and .png images are allowed.'));
  }
  return cb(null, true);
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 },
});

router.post('/:folder', requireAdmin, (req, res) => {
  const { folder } = req.params;
  if (!ALLOWED_FOLDERS.has(folder)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid upload folder. Allowed: cars, articles, reviews.',
    });
  }

  return upload.single('image')(req, res, (err) => {
    if (err) {
      return res.status(400).json({
        success: false,
        message: err.message || 'Image upload failed.',
      });
    }
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No image file provided. Use field name "image".',
      });
    }
    const imageUrl = `/uploads/${folder}/${req.file.filename}`;
    return res.status(201).json({
      success: true,
      imageUrl,
      filename: req.file.filename,
    });
  });
});

module.exports = router;
