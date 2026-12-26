const fs = require('fs');
const path = require('path');

const FAQS_FILE = path.join(__dirname, '..', 'data', 'faqs.json');

const readFaqs = () => {
  if (!fs.existsSync(FAQS_FILE)) {
    fs.writeFileSync(FAQS_FILE, '[]\n', 'utf-8');
    return [];
  }
  const raw = fs.readFileSync(FAQS_FILE, 'utf-8').trim();
  if (!raw) return [];
  const parsed = JSON.parse(raw);
  return Array.isArray(parsed) ? parsed : [];
};

const writeFaqs = (faqs) => {
  fs.writeFileSync(FAQS_FILE, `${JSON.stringify(faqs, null, 2)}\n`, 'utf-8');
};

const getFaqs = (req, res) => {
  try {
    return res.status(200).json(readFaqs());
  } catch (error) {
    console.error('Error fetching FAQs:', error);
    return res.status(500).json({ message: 'Failed to load FAQs' });
  }
};

const createFaq = (req, res) => {
  try {
    const { question, answer } = req.body || {};
    if (!question || !answer) {
      return res.status(400).json({
        success: false,
        message: 'Question and answer are required.',
      });
    }

    const faqs = readFaqs();
    const nextId = faqs.reduce((max, f) => Math.max(max, Number(f.id) || 0), 0) + 1;
    const newFaq = {
      id: nextId,
      question: String(question).trim(),
      answer: String(answer).trim(),
    };
    faqs.push(newFaq);
    writeFaqs(faqs);

    return res.status(201).json({
      success: true,
      message: 'FAQ added successfully.',
      faq: newFaq,
    });
  } catch (error) {
    console.error('Error creating FAQ:', error);
    return res.status(500).json({ success: false, message: 'Failed to add FAQ.' });
  }
};

const updateFaq = (req, res) => {
  try {
    const { id } = req.params;
    const faqs = readFaqs();
    const index = faqs.findIndex((f) => String(f.id) === String(id));
    if (index === -1) {
      return res.status(404).json({ success: false, message: 'FAQ not found.' });
    }

    const { question, answer } = req.body || {};
    faqs[index] = {
      ...faqs[index],
      question: question !== undefined ? String(question).trim() : faqs[index].question,
      answer: answer !== undefined ? String(answer).trim() : faqs[index].answer,
    };
    writeFaqs(faqs);

    return res.status(200).json({
      success: true,
      message: 'FAQ updated successfully.',
      faq: faqs[index],
    });
  } catch (error) {
    console.error('Error updating FAQ:', error);
    return res.status(500).json({ success: false, message: 'Failed to update FAQ.' });
  }
};

const deleteFaq = (req, res) => {
  try {
    const { id } = req.params;
    const faqs = readFaqs();
    const index = faqs.findIndex((f) => String(f.id) === String(id));
    if (index === -1) {
      return res.status(404).json({ success: false, message: 'FAQ not found.' });
    }

    const [removed] = faqs.splice(index, 1);
    writeFaqs(faqs);

    return res.status(200).json({
      success: true,
      message: 'FAQ deleted successfully.',
      faq: removed,
    });
  } catch (error) {
    console.error('Error deleting FAQ:', error);
    return res.status(500).json({ success: false, message: 'Failed to delete FAQ.' });
  }
};

module.exports = {
  getFaqs,
  createFaq,
  updateFaq,
  deleteFaq,
};
