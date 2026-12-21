const fs = require('fs');
const path = require('path');

const NEWSLETTER_FILE = path.join(__dirname, '..', 'data', 'newsletter.json');

const readSubscribers = () => {
  if (!fs.existsSync(NEWSLETTER_FILE)) {
    fs.writeFileSync(NEWSLETTER_FILE, '[]\n', 'utf-8');
    return [];
  }
  const raw = fs.readFileSync(NEWSLETTER_FILE, 'utf-8').trim();
  if (!raw) return [];
  const parsed = JSON.parse(raw);
  return Array.isArray(parsed) ? parsed : [];
};

const getSubscribers = (req, res) => {
  try {
    return res.status(200).json(readSubscribers());
  } catch (error) {
    console.error('Error reading newsletter subscribers:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to load subscribers.',
    });
  }
};

const subscribeNewsletter = (req, res) => {
  try {
    const email = ((req.body && req.body.email) || '').trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email || !emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid email address.',
      });
    }

    const subscribers = readSubscribers();
    const alreadySubscribed = subscribers.some((s) => s.email === email);

    if (alreadySubscribed) {
      return res.status(200).json({
        success: true,
        alreadySubscribed: true,
        message: 'You are already subscribed!',
      });
    }

    const entry = {
      id: `NL-${Date.now()}`,
      email,
      createdAt: new Date().toISOString(),
    };

    subscribers.push(entry);
    fs.writeFileSync(NEWSLETTER_FILE, `${JSON.stringify(subscribers, null, 2)}\n`, 'utf-8');
    console.log(`Newsletter subscribed (${entry.email}) -> ${NEWSLETTER_FILE}`);

    return res.status(201).json({
      success: true,
      message: 'Subscribed! Thank you.',
      subscriber: entry,
    });
  } catch (error) {
    console.error('Error saving newsletter subscription:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to subscribe. Please try again.',
    });
  }
};

module.exports = {
  getSubscribers,
  subscribeNewsletter,
};
