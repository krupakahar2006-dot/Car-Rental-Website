const fs = require('fs');
const path = require('path');

const MESSAGES_FILE = path.join(__dirname, '..', 'data', 'messages.json');
const CONTACTS_FILE = path.join(__dirname, '..', 'data', 'contacts.json');

const readArrayFile = (filePath) => {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, '[]\n', 'utf-8');
    return [];
  }
  const raw = fs.readFileSync(filePath, 'utf-8').trim();
  if (!raw) return [];
  const parsed = JSON.parse(raw);
  return Array.isArray(parsed) ? parsed : [];
};

const writeArrayFile = (filePath, data) => {
  fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, 'utf-8');
};

const getContacts = (req, res) => {
  try {
    const messages = readArrayFile(MESSAGES_FILE).map((item, idx) => ({
      ...item,
      id: item.id || item.referenceId || `MSG-${idx + 1}`,
    }));
    return res.status(200).json(messages);
  } catch (error) {
    console.error('Error reading messages:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to load messages.',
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

    const referenceId = `CT-${Date.now()}`;
    const newSubmission = {
      id: referenceId,
      referenceId,
      name,
      email,
      phone: phone || '',
      location: location || '',
      subject: subject || 'General inquiry',
      message,
      createdAt: new Date().toISOString(),
    };

    const messages = readArrayFile(MESSAGES_FILE);
    messages.push(newSubmission);
    writeArrayFile(MESSAGES_FILE, messages);

    // Keep contacts.json synced for backward compatibility
    const contacts = readArrayFile(CONTACTS_FILE);
    contacts.push(newSubmission);
    writeArrayFile(CONTACTS_FILE, contacts);

    console.log(`Message saved (${referenceId}) -> ${MESSAGES_FILE}`);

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

const deleteMessage = (req, res) => {
  try {
    const { id } = req.params;
    const messages = readArrayFile(MESSAGES_FILE);
    const index = messages.findIndex(
      (item) => String(item.id) === String(id) || String(item.referenceId) === String(id)
    );

    if (index === -1) {
      return res.status(404).json({
        success: false,
        message: 'Message not found.',
      });
    }

    const [removed] = messages.splice(index, 1);
    writeArrayFile(MESSAGES_FILE, messages);

    // Also remove matching entry from contacts.json if present
    const contacts = readArrayFile(CONTACTS_FILE);
    const filteredContacts = contacts.filter(
      (item) => String(item.id) !== String(id) && String(item.referenceId) !== String(id)
    );
    writeArrayFile(CONTACTS_FILE, filteredContacts);

    return res.status(200).json({
      success: true,
      message: 'Message deleted successfully.',
      deleted: removed,
    });
  } catch (error) {
    console.error('Error deleting message:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to delete message.',
    });
  }
};

module.exports = {
  getContacts,
  submitContact,
  deleteMessage,
};
