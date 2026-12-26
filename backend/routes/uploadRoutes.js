const express = require('express');
const fs = require('fs');
const path = require('path');
const multer = require('multer');
const { requireAdmin, requireAuth } = require('../middleware/authMiddleware');

const router = express.Router();
const ALLOWED_FOLDERS = new Set(['cars', 'articles', 'reviews', 'avatars']);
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

// Authenticated user avatar upload (accessible by both customers and admins)
const avatarStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    const targetDir = path.join(UPLOADS_ROOT, 'avatars');
    fs.mkdirSync(targetDir, { recursive: true });
    return cb(null, targetDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase() || '.webp';
    const uid = req.session && req.session.user ? String(req.session.user.id).replace(/[^a-zA-Z0-9-]/g, '') : 'user';
    cb(null, `avatar-${uid}-${Date.now()}${ext}`);
  },
});

const avatarUpload = multer({
  storage: avatarStorage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 },
});

router.post('/avatar', requireAuth, (req, res) => {
  return avatarUpload.single('image')(req, res, (err) => {
    if (err) {
      return res.status(400).json({
        success: false,
        message: err.message || 'Avatar upload failed.',
      });
    }
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No image file provided. Use field name "image".',
      });
    }
    const imageUrl = `/uploads/avatars/${req.file.filename}`;
    return res.status(201).json({
      success: true,
      imageUrl,
      filename: req.file.filename,
    });
  });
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
