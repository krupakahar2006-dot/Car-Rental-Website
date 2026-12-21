const fs = require('fs');
const path = require('path');

const CONTACTS_FILE = path.join(__dirname, '..', 'data', 'contacts.json');

const readContacts = () => {
  if (!fs.existsSync(CONTACTS_FILE)) {
    fs.writeFileSync(CONTACTS_FILE, '[]\n', 'utf-8');
    return [];
  }
  const raw = fs.readFileSync(CONTACTS_FILE, 'utf-8').trim();
  if (!raw) {
    return [];
  }
  const parsed = JSON.parse(raw);
  return Array.isArray(parsed) ? parsed : [];
};

const getContacts = (req, res) => {
  try {
    const contacts = readContacts();
    return res.status(200).json(contacts);
  } catch (error) {
    console.error('Error reading contacts:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to load contact submissions.',
    });
  }
};

const submitContact = (req, res) => {
  try {
    const { name, email, phone, location, subject, message } = req.body || {};

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and message are required.',
      });
    }

    const contacts = readContacts();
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
    fs.writeFileSync(CONTACTS_FILE, `${JSON.stringify(contacts, null, 2)}\n`, 'utf-8');
    console.log(`Contact saved (${referenceId}) -> ${CONTACTS_FILE}`);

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
  getContacts,
  submitContact,
};
