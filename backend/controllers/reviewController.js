const fs = require('fs');
const path = require('path');

const REVIEWS_FILE = path.join(__dirname, '..', 'data', 'reviews.json');

const readReviews = () => {
  if (!fs.existsSync(REVIEWS_FILE)) {
    fs.writeFileSync(REVIEWS_FILE, '[]\n', 'utf-8');
    return [];
  }
  const raw = fs.readFileSync(REVIEWS_FILE, 'utf-8').trim();
  if (!raw) return [];
  const parsed = JSON.parse(raw);
  return Array.isArray(parsed) ? parsed : [];
};

const writeReviews = (reviews) => {
  fs.writeFileSync(REVIEWS_FILE, `${JSON.stringify(reviews, null, 2)}\n`, 'utf-8');
};

const getReviews = (req, res) => {
  try {
    return res.status(200).json(readReviews());
  } catch (error) {
    console.error('Error fetching reviews:', error);
    return res.status(500).json({ message: 'Failed to load reviews' });
  }
};

const createReview = (req, res) => {
  try {
    const { name, role, rating, comment, text, avatar, date } = req.body || {};
    const bodyText = String(comment || text || '').trim();
    if (!name || !bodyText) {
      return res.status(400).json({
        success: false,
        message: 'Reviewer name and comment are required.',
      });
    }

    const reviews = readReviews();
    const nextId = reviews.reduce((max, r) => Math.max(max, Number(r.id) || 0), 0) + 1;
    const cleanAvatar = String(avatar || 'img1.webp').trim().replace(/\\/g, '/');

    const newReview = {
      id: nextId,
      name: String(name).trim(),
      role: String(role || 'Customer').trim(),
      date: String(
        date ||
          new Date().toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric',
          })
      ).trim(),
      rating: Math.min(5, Math.max(1, Number(rating) || 5)),
      avatar: cleanAvatar,
      tabAvatar: cleanAvatar,
      comment: bodyText,
      text: bodyText,
    };

    reviews.push(newReview);
    writeReviews(reviews);

    return res.status(201).json({
      success: true,
      message: 'Review added successfully.',
      review: newReview,
    });
  } catch (error) {
    console.error('Error creating review:', error);
    return res.status(500).json({ success: false, message: 'Failed to add review.' });
  }
};

const updateReview = (req, res) => {
  try {
    const { id } = req.params;
    const reviews = readReviews();
    const index = reviews.findIndex((r) => String(r.id) === String(id));
    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Review not found.' });
    }

    const existing = reviews[index];
    const { name, role, rating, comment, text, avatar, date } = req.body || {};
    const bodyText =
      comment !== undefined
        ? String(comment).trim()
        : text !== undefined
          ? String(text).trim()
          : (existing.comment || existing.text || '');
    const nextAvatar =
      avatar !== undefined ? String(avatar).trim().replace(/\\/g, '/') : existing.avatar;

    reviews[index] = {
      ...existing,
      name: name !== undefined ? String(name).trim() : existing.name,
      role: role !== undefined ? String(role).trim() : (existing.role || 'Customer'),
      date: date !== undefined ? String(date).trim() : existing.date,
      rating: rating !== undefined ? Math.min(5, Math.max(1, Number(rating) || 5)) : existing.rating,
      avatar: nextAvatar,
      tabAvatar: nextAvatar,
      comment: bodyText,
      text: bodyText,
    };

    writeReviews(reviews);

    return res.status(200).json({
      success: true,
      message: 'Review updated successfully.',
      review: reviews[index],
    });
  } catch (error) {
    console.error('Error updating review:', error);
    return res.status(500).json({ success: false, message: 'Failed to update review.' });
  }
};

const deleteReview = (req, res) => {
  try {
    const { id } = req.params;
    const reviews = readReviews();
    const index = reviews.findIndex((r) => String(r.id) === String(id));
    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Review not found.' });
    }

    const [removed] = reviews.splice(index, 1);
    writeReviews(reviews);

    return res.status(200).json({
      success: true,
      message: 'Review deleted successfully.',
      review: removed,
    });
  } catch (error) {
    console.error('Error deleting review:', error);
    return res.status(500).json({ success: false, message: 'Failed to delete review.' });
  }
};

module.exports = {
  getReviews,
  createReview,
  updateReview,
  deleteReview,
};
