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
  updateAdminProfile,
} = require('../controllers/authController');
const { requireAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', registerUser);
router.post('/verify-email', verifyEmailOtp);
router.post('/resend-otp', resendVerificationOtp);
router.post('/google', googleLogin);
router.post('/login', loginUser);
router.post('/logout', logoutUser);
router.get('/me', getCurrentUser);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);
router.put('/admin-profile', requireAdmin, updateAdminProfile);

module.exports = router;
