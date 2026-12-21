const fs = require('fs');
const path = require('path');

const BOOKINGS_FILE = path.join(__dirname, '..', 'data', 'bookings.json');

const readBookings = () => {
  if (!fs.existsSync(BOOKINGS_FILE)) {
    fs.writeFileSync(BOOKINGS_FILE, '[]\n', 'utf-8');
    return [];
  }
  const raw = fs.readFileSync(BOOKINGS_FILE, 'utf-8').trim();
  if (!raw) {
    return [];
  }
  const parsed = JSON.parse(raw);
  return Array.isArray(parsed) ? parsed : [];
};

const getBookings = (req, res) => {
  try {
    const bookings = readBookings();
    return res.status(200).json(bookings);
  } catch (error) {
    console.error('Error reading bookings:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to load bookings.',
    });
  }
};

const createBooking = (req, res) => {
  try {
    const {
      carId,
      carName,
      rentalType,
      serviceType,
      pickupLocation,
      returnLocation,
      pickupDate,
      pickupTime,
      returnDate,
      returnTime,
      deliveryOption,
      insuranceType,
      rentalDays,
      estimatedTotal,
      customer,
    } = req.body || {};

    if (!pickupLocation || !pickupDate || !returnDate) {
      return res.status(400).json({
        success: false,
        message: 'pickupLocation, pickupDate, and returnDate are required.',
      });
    }

    const bookings = readBookings();
    const confirmationId = `BK-${Date.now()}`;

    const newBooking = {
      confirmationId,
      carId: carId || null,
      carName: carName || null,
      rentalType: rentalType || 'Daily Rental',
      serviceType: serviceType || 'Self-Drive Car Rental',
      pickupLocation,
      returnLocation: returnLocation || pickupLocation,
      pickupDate,
      pickupTime: pickupTime || null,
      returnDate,
      returnTime: returnTime || null,
      deliveryOption: deliveryOption || 'Self Pickup',
      insuranceType: insuranceType || 'Basic Insurance',
      rentalDays: rentalDays || 1,
      estimatedTotal: estimatedTotal || null,
      customer: customer || {},
      createdAt: new Date().toISOString(),
    };

    bookings.push(newBooking);
    fs.writeFileSync(BOOKINGS_FILE, `${JSON.stringify(bookings, null, 2)}\n`, 'utf-8');
    console.log(`Booking saved (${confirmationId}) -> ${BOOKINGS_FILE}`);

    return res.status(201).json({
      success: true,
      confirmationId,
      message: 'Booking request received successfully.',
      booking: newBooking,
    });
  } catch (error) {
    console.error('Error creating booking:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to save booking request.',
    });
  }
};

module.exports = {
  getBookings,
  createBooking,
};
