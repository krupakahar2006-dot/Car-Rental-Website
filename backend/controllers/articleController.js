const fs = require('fs');
const path = require('path');

const ARTICLES_FILE = path.join(__dirname, '..', 'data', 'articles.json');
const BLOGS_FILE = path.join(__dirname, '..', 'data', 'blogs.json');

const readArticles = () => {
  if (!fs.existsSync(ARTICLES_FILE)) {
    fs.writeFileSync(ARTICLES_FILE, '[]\n', 'utf-8');
    return [];
  }
  const raw = fs.readFileSync(ARTICLES_FILE, 'utf-8').trim();
  if (!raw) return [];
  const parsed = JSON.parse(raw);
  return Array.isArray(parsed) ? parsed : [];
};

const writeArticles = (articles) => {
  fs.writeFileSync(ARTICLES_FILE, `${JSON.stringify(articles, null, 2)}\n`, 'utf-8');
  // Mirror into blogs.json so legacy /api/blogs always stays synced
  const blogsMirror = articles.map((a) => ({
    ...a,
    excerpt: a.excerpt || a.subtitle || '',
    content: Array.isArray(a.content)
      ? a.content
      : String(a.content || '')
          .split(/\n{2,}/)
          .filter(Boolean),
  }));
  fs.writeFileSync(BLOGS_FILE, `${JSON.stringify(blogsMirror, null, 2)}\n`, 'utf-8');
};

const getArticles = (req, res) => {
  try {
    const articles = readArticles();
    const { category, search } = req.query;
    let result = articles;

    if (category && category.toLowerCase() !== 'all') {
      const normalized = category.toLowerCase();
      result = result.filter(
        (item) => item.category && item.category.toLowerCase() === normalized
      );
    }

    if (search && search.trim()) {
      const term = search.trim().toLowerCase();
      result = result.filter((item) =>
        [item.title, item.subtitle, item.excerpt, item.category, item.content]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()
          .includes(term)
      );
    }

    return res.status(200).json(result);
  } catch (error) {
    console.error('Error loading articles:', error);
    return res.status(500).json({ success: false, message: 'Failed to load articles.' });
  }
};

const getArticleById = (req, res) => {
  try {
    const { id } = req.params;
    const articles = readArticles();
    const found = articles.find(
      (a) => String(a.id) === String(id) || a.slug === String(id).toLowerCase()
    );
    if (!found) {
      return res.status(404).json({ success: false, message: 'Article not found.' });
    }
    return res.status(200).json(found);
  } catch (error) {
    console.error('Error loading article:', error);
    return res.status(500).json({ success: false, message: 'Failed to load article.' });
  }
};

const createArticle = (req, res) => {
  try {
    const { title, subtitle, excerpt, category, content, readTime, image, featured } = req.body || {};
    if (!title || !content) {
      return res.status(400).json({
        success: false,
        message: 'Title and content are required.',
      });
    }

    const articles = readArticles();
    const nextId = articles.reduce((max, a) => Math.max(max, Number(a.id) || 0), 0) + 1;
    const cleanTitle = String(title).trim();
    const cleanSubtitle = String(subtitle || excerpt || '').trim();
    const newArticle = {
      id: nextId,
      slug: cleanTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + `-${nextId}`,
      title: cleanTitle,
      subtitle: cleanSubtitle,
      excerpt: cleanSubtitle,
      category: String(category || 'Guides').trim(),
      content: String(content).trim(),
      readTime: String(readTime || '4 Min').trim(),
      views: '0',
      image: String(image || 'article1.webp').trim().replace(/\\/g, '/'),
      featured: Boolean(featured),
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      createdAt: new Date().toISOString(),
    };

    articles.push(newArticle);
    writeArticles(articles);

    return res.status(201).json({
      success: true,
      message: 'Article created successfully.',
      article: newArticle,
    });
  } catch (error) {
    console.error('Error creating article:', error);
    return res.status(500).json({ success: false, message: 'Failed to create article.' });
  }
};

const updateArticle = (req, res) => {
  try {
    const { id } = req.params;
    const articles = readArticles();
    const index = articles.findIndex((a) => String(a.id) === String(id));
    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Article not found.' });
    }

    const existing = articles[index];
    const { title, subtitle, excerpt, category, content, readTime, image, featured } = req.body || {};
    const nextSubtitle =
      subtitle !== undefined
        ? String(subtitle).trim()
        : excerpt !== undefined
          ? String(excerpt).trim()
          : existing.subtitle;

    articles[index] = {
      ...existing,
      title: title !== undefined ? String(title).trim() : existing.title,
      subtitle: nextSubtitle,
      excerpt: nextSubtitle,
      category: category !== undefined ? String(category).trim() : existing.category,
      content: content !== undefined ? String(content).trim() : existing.content,
      readTime: readTime !== undefined ? String(readTime).trim() : existing.readTime,
      image: image !== undefined ? String(image).trim().replace(/\\/g, '/') : existing.image,
      featured: featured !== undefined ? Boolean(featured) : existing.featured,
    };
    writeArticles(articles);

    return res.status(200).json({
      success: true,
      message: 'Article updated successfully.',
      article: articles[index],
    });
  } catch (error) {
    console.error('Error updating article:', error);
    return res.status(500).json({ success: false, message: 'Failed to update article.' });
  }
};

const deleteArticle = (req, res) => {
  try {
    const { id } = req.params;
    const articles = readArticles();
    const index = articles.findIndex((a) => String(a.id) === String(id));
    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Article not found.' });
    }

    const [removed] = articles.splice(index, 1);
    writeArticles(articles);

    return res.status(200).json({
      success: true,
      message: 'Article deleted successfully.',
      article: removed,
    });
  } catch (error) {
    console.error('Error deleting article:', error);
    return res.status(500).json({ success: false, message: 'Failed to delete article.' });
  }
};

module.exports = {
  getArticles,
  getArticleById,
  createArticle,
  updateArticle,
  deleteArticle,
};
