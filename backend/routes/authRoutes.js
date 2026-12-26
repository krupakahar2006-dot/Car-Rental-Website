const express = require('express');
const {
  loginUser,
  registerUser,
  verifyEmailOtp,
  resendVerificationOtp,
  googleLogin,
  forgotPassword,
  resetPassword,
  logoutUser,
  getCurrentUser,
  getProfile,
  updateProfile,
  changePassword,
  updateAdminProfile,
} = require('../controllers/authController');
const { requireAdmin, requireAuth } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', registerUser);
router.post('/verify-email', verifyEmailOtp);
router.post('/resend-otp', resendVerificationOtp);
router.post('/google', googleLogin);
router.post('/login', loginUser);
router.post('/logout', logoutUser);
router.get('/me', getCurrentUser);
router.get('/profile', requireAuth, getProfile);
router.put('/profile', requireAuth, updateProfile);
router.put('/change-password', requireAuth, changePassword);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);
router.put('/admin-profile', requireAdmin, updateAdminProfile);

module.exports = router;
