const express = require('express');
const {
  getBookings,
  getMyBookings,
  createBooking,
  updateBookingStatus,
  deleteBooking,
} = require('../controllers/bookingController');
const { requireAuth, requireAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', requireAdmin, getBookings);
router.get('/my', requireAuth, getMyBookings);
router.post('/', requireAuth, createBooking);
router.patch('/:id/status', requireAdmin, updateBookingStatus);
router.delete('/:id', requireAdmin, deleteBooking);

module.exports = router;
