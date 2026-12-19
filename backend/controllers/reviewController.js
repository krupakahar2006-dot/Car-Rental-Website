const { readJsonFile } = require('../data/storage');

const getReviews = (req, res) => {
  try {
    const reviews = readJsonFile('reviews.json');
    res.status(200).json(reviews);
  } catch (error) {
    console.error('Error fetching reviews:', error);
    res.status(500).json({ message: 'Failed to load reviews' });
  }
};

module.exports = {
  getReviews,
};
