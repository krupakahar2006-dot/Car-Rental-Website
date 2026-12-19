const { readJsonFile, writeJsonFile } = require('../data/storage');

const submitContact = (req, res) => {
  try {
    const { name, email, phone, location, subject, message } = req.body || {};

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and message are required.',
      });
    }

    const contacts = readJsonFile('contacts.json');
    const referenceId = `CT-${Date.now()}`;

    const newSubmission = {
      referenceId,
      name,
      email,
      phone: phone || '',
      location: location || '',
      subject: subject || 'General inquiry',
      message,
      createdAt: new Date().toISOString(),
    };

    contacts.push(newSubmission);
    writeJsonFile('contacts.json', contacts);

    return res.status(201).json({
      success: true,
      referenceId,
      message: 'Thank you for contacting us. Our team will get back to you soon.',
    });
  } catch (error) {
    console.error('Error saving contact submission:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to submit contact message.',
    });
  }
};

module.exports = {
  submitContact,
};
