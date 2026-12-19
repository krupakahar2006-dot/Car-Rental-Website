const { readJsonFile } = require('../data/storage');

const getAboutInfo = (req, res) => {
  try {
    const about = readJsonFile('about.json');
    res.status(200).json(about);
  } catch (error) {
    console.error('Error fetching about info:', error);
    res.status(500).json({ message: 'Failed to load about information' });
  }
};

module.exports = {
  getAboutInfo,
};
