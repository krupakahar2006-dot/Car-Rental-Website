const { readJsonFile } = require('../data/storage');

const getBlogs = (req, res) => {
  try {
    const blogs = readJsonFile('blogs.json');
    const { category, search } = req.query;

    let result = blogs;

    if (category && category.toLowerCase() !== 'all') {
      const normalized = category.toLowerCase();
      result = result.filter(
        (blog) => blog.category && blog.category.toLowerCase() === normalized
      );
    }

    if (search && search.trim()) {
      const term = search.trim().toLowerCase();
      result = result.filter((blog) =>
        [blog.title, blog.excerpt, blog.category, ...(blog.content || [])]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()
          .includes(term)
      );
    }

    res.status(200).json(result);
  } catch (error) {
    console.error('Error fetching blogs:', error);
    res.status(500).json({ message: 'Failed to load blog articles' });
  }
};

const getBlogById = (req, res) => {
  try {
    const blogs = readJsonFile('blogs.json');
    const { id } = req.params;

    const blog = blogs.find(
      (item) => String(item.id) === String(id) || item.slug === String(id).toLowerCase()
    );

    if (!blog) {
      return res.status(404).json({ message: 'Blog article not found' });
    }

    return res.status(200).json(blog);
  } catch (error) {
    console.error('Error fetching blog article:', error);
    return res.status(500).json({ message: 'Failed to load blog article' });
  }
};

module.exports = {
  getBlogs,
  getBlogById,
};
