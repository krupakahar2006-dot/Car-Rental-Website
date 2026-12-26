const express = require('express');
const {
  getCars,
  getCarById,
  createCar,
  updateCar,
  deleteCar,
} = require('../controllers/carController');
const { requireAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getCars);
router.get('/:id', getCarById);
router.post('/', requireAdmin, createCar);
router.put('/:id', requireAdmin, updateCar);
router.delete('/:id', requireAdmin, deleteCar);

module.exports = router;
