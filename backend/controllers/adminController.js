const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '..', 'data');

const readArray = (filename) => {
  const filePath = path.join(dataDir, filename);
  if (!fs.existsSync(filePath)) return [];
  const raw = fs.readFileSync(filePath, 'utf-8').trim();
  if (!raw) return [];
  const parsed = JSON.parse(raw);
  return Array.isArray(parsed) ? parsed : [];
};

const getAdminStats = (req, res) => {
  try {
    const cars = readArray('cars.json');
    const articles = readArray('articles.json');
    const users = readArray('users.json');
    const bookings = readArray('bookings.json');
    const messages = readArray('messages.json');

    const pendingBookings = bookings.filter((b) => (b.status || 'Pending') === 'Pending').length;
    const confirmedBookings = bookings.filter((b) => b.status === 'Confirmed').length;
    const completedBookings = bookings.filter((b) => b.status === 'Completed').length;
    const cancelledBookings = bookings.filter((b) => b.status === 'Cancelled').length;

    return res.status(200).json({
      totalCars: cars.length,
      totalArticles: articles.length,
      totalUsers: users.filter((u) => u.role !== 'admin').length,
      totalBookings: bookings.length,
      pendingBookings,
      confirmedBookings,
      completedBookings,
      cancelledBookings,
      totalMessages: messages.length,
    });
  } catch (error) {
    console.error('Error computing admin stats:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to load dashboard statistics.',
    });
  }
};

module.exports = {
  getAdminStats,
};
