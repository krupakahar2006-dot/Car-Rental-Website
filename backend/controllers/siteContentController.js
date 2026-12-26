const fs = require('fs');
const path = require('path');

const SITE_CONTENT_FILE = path.join(__dirname, '..', 'data', 'siteContent.json');

const readContent = () => {
  if (!fs.existsSync(SITE_CONTENT_FILE)) {
    return {};
  }
  const raw = fs.readFileSync(SITE_CONTENT_FILE, 'utf-8').trim();
  return raw ? JSON.parse(raw) : {};
};

const getSiteContent = (req, res) => {
  try {
    return res.status(200).json(readContent());
  } catch (error) {
    console.error('Error reading site content:', error);
    return res.status(500).json({ success: false, message: 'Failed to load site content.' });
  }
};

const updateSiteContent = (req, res) => {
  try {
    const existing = readContent();
    const { hero, whyChooseUs, aboutUs, contactInfo } = req.body || {};

    const updated = {
      hero: hero ? { ...(existing.hero || {}), ...hero } : existing.hero,
      whyChooseUs: whyChooseUs ? { ...(existing.whyChooseUs || {}), ...whyChooseUs } : existing.whyChooseUs,
      aboutUs: aboutUs ? { ...(existing.aboutUs || {}), ...aboutUs } : existing.aboutUs,
      contactInfo: contactInfo ? { ...(existing.contactInfo || {}), ...contactInfo } : existing.contactInfo,
    };

    fs.writeFileSync(SITE_CONTENT_FILE, `${JSON.stringify(updated, null, 2)}\n`, 'utf-8');

    return res.status(200).json({
      success: true,
      message: 'Site content updated successfully.',
      content: updated,
    });
  } catch (error) {
    console.error('Error updating site content:', error);
    return res.status(500).json({ success: false, message: 'Failed to update site content.' });
  }
};

module.exports = {
  getSiteContent,
  updateSiteContent,
};
