const { readJsonFile, writeJsonFile } = require('../data/storage');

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

    const bookings = readJsonFile('bookings.json');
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
    writeJsonFile('bookings.json', bookings);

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
  createBooking,
};
