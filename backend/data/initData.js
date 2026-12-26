const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const BACKEND_DIR = path.join(__dirname, '..');
const DATA_DIR = __dirname;
const UPLOADS_DIR = path.join(BACKEND_DIR, 'uploads');

const readJsonArray = (filePath) => {
  if (!fs.existsSync(filePath)) return [];
  const raw = fs.readFileSync(filePath, 'utf-8').trim();
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const ensureFile = (filePath, defaultData) => {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, `${JSON.stringify(defaultData, null, 2)}\n`, 'utf-8');
  }
};

const initializeStorage = () => {
  // 1. Auto-create upload subdirectories if missing
  for (const sub of ['cars', 'articles', 'reviews', 'avatars']) {
    fs.mkdirSync(path.join(UPLOADS_DIR, sub), { recursive: true });
  }

  // 2. Ensure core JSON arrays exist (never overwrite existing files)
  for (const name of ['cars.json', 'bookings.json', 'reviews.json', 'faqs.json', 'messages.json', 'contacts.json', 'blogs.json', 'newsletter.json']) {
    ensureFile(path.join(DATA_DIR, name), []);
  }

  // 3. Seed articles.json from blogs.json only if articles.json does not exist
  const articlesPath = path.join(DATA_DIR, 'articles.json');
  if (!fs.existsSync(articlesPath)) {
    const blogs = readJsonArray(path.join(DATA_DIR, 'blogs.json'));
    const seededArticles = blogs.map((b) => ({
      id: b.id,
      slug: b.slug,
      title: b.title,
      subtitle: b.subtitle || b.excerpt || '',
      excerpt: b.excerpt || b.subtitle || '',
      category: b.category || 'Guides',
      content: Array.isArray(b.content) ? b.content.join('\n\n') : (b.content || ''),
      readTime: b.readTime || '4 Min',
      views: b.views || '0',
      image: b.image || 'article1.webp',
      featured: Boolean(b.featured),
      date: b.date || new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      createdAt: b.createdAt || new Date().toISOString(),
    }));
    fs.writeFileSync(articlesPath, `${JSON.stringify(seededArticles, null, 2)}\n`, 'utf-8');
  }

  // 4. Create users.json with default admin only if missing (never rewrite existing file on boot)
  const usersPath = path.join(DATA_DIR, 'users.json');
  if (!fs.existsSync(usersPath)) {
    const adminsPath = path.join(DATA_DIR, 'admins.json');
    const rawAdmins = readJsonArray(adminsPath);
    const existingAdmin = rawAdmins.find((a) => a.email && a.email.toLowerCase() === 'admin@carrental.com');
    const adminHash =
      existingAdmin && String(existingAdmin.password || '').startsWith('$2')
        ? existingAdmin.password
        : bcrypt.hashSync('Admin@123', 10);

    const initialUsers = [
      {
        id: 'admin-1',
        name: existingAdmin ? existingAdmin.name : 'Site Administrator',
        email: 'admin@carrental.com',
        phone: existingAdmin ? (existingAdmin.phone || '') : '09120000000',
        passwordHash: adminHash,
        role: 'admin',
        resetToken: null,
        resetTokenExpiry: null,
        createdAt: new Date().toISOString(),
      },
    ];
    fs.writeFileSync(usersPath, `${JSON.stringify(initialUsers, null, 2)}\n`, 'utf-8');
  }
};

module.exports = {
  initializeStorage,
  readJsonArray,
};
