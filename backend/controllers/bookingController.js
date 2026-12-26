const fs = require('fs');
const path = require('path');

const BOOKINGS_FILE = path.join(__dirname, '..', 'data', 'bookings.json');
const VALID_STATUSES = ['Pending', 'Confirmed', 'Completed', 'Cancelled'];

const readBookings = () => {
  if (!fs.existsSync(BOOKINGS_FILE)) {
    fs.writeFileSync(BOOKINGS_FILE, '[]\n', 'utf-8');
    return [];
  }
  const raw = fs.readFileSync(BOOKINGS_FILE, 'utf-8').trim();
  if (!raw) return [];
  const parsed = JSON.parse(raw);
  return Array.isArray(parsed) ? parsed : [];
};

const writeBookings = (bookings) => {
  fs.writeFileSync(BOOKINGS_FILE, `${JSON.stringify(bookings, null, 2)}\n`, 'utf-8');
};

const getBookings = (req, res) => {
  try {
    const bookings = readBookings().map((item) => ({
      ...item,
      id: item.id || item.confirmationId,
      status: item.status || 'Pending',
    }));
    return res.status(200).json(bookings);
  } catch (error) {
    console.error('Error reading bookings:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to load bookings.',
    });
  }
};

const getMyBookings = (req, res) => {
  try {
    const currentUser = req.session.user;
    const bookings = readBookings()
      .filter(
        (b) =>
          (b.userId !== undefined && b.userId !== null && String(b.userId) === String(currentUser.id)) ||
          (b.customer &&
            b.customer.email &&
            currentUser.email &&
            b.customer.email.toLowerCase() === currentUser.email.toLowerCase())
      )
      .map((item) => ({
        ...item,
        id: item.id || item.confirmationId,
        status: item.status || 'Pending',
      }));
    return res.status(200).json(bookings);
  } catch (error) {
    console.error('Error loading user bookings:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to load your bookings.',
    });
  }
};

const createBooking = (req, res) => {
  try {
    const currentUser = req.session && req.session.user ? req.session.user : null;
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
      id: confirmationId,
      confirmationId,
      userId: currentUser ? currentUser.id : null,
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
      customer: {
        name: (customer && customer.name) || (currentUser ? currentUser.name : ''),
        phone: (customer && customer.phone) || '',
        email: (customer && customer.email) || (currentUser ? currentUser.email : ''),
      },
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };

    bookings.push(newBooking);
    writeBookings(bookings);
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

const updateBookingStatus = (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body || {};

    if (!VALID_STATUSES.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Status must be one of: ${VALID_STATUSES.join(', ')}.`,
      });
    }

    const bookings = readBookings();
    const index = bookings.findIndex(
      (b) => String(b.id) === String(id) || String(b.confirmationId) === String(id)
    );

    if (index === -1) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found.',
      });
    }

    bookings[index] = {
      ...bookings[index],
      id: bookings[index].id || bookings[index].confirmationId,
      status,
      updatedAt: new Date().toISOString(),
    };
    writeBookings(bookings);

    return res.status(200).json({
      success: true,
      message: `Booking status updated to ${status}.`,
      booking: bookings[index],
    });
  } catch (error) {
    console.error('Error updating booking status:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to update booking status.',
    });
  }
};

const deleteBooking = (req, res) => {
  try {
    const { id } = req.params;
    const bookings = readBookings();
    const index = bookings.findIndex(
      (b) => String(b.id) === String(id) || String(b.confirmationId) === String(id)
    );

    if (index === -1) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found.',
      });
    }

    const [removed] = bookings.splice(index, 1);
    writeBookings(bookings);

    return res.status(200).json({
      success: true,
      message: 'Booking deleted successfully.',
      booking: removed,
    });
  } catch (error) {
    console.error('Error deleting booking:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to delete booking.',
    });
  }
};

module.exports = {
  getBookings,
  getMyBookings,
  createBooking,
  updateBookingStatus,
  deleteBooking,
};
