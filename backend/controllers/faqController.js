const { readJsonFile } = require('../data/storage');

const getFaqs = (req, res) => {
  try {
    const faqs = readJsonFile('faqs.json');
    res.status(200).json(faqs);
  } catch (error) {
    console.error('Error fetching FAQs:', error);
    res.status(500).json({ message: 'Failed to load FAQs' });
  }
};

module.exports = {
  getFaqs,
};
