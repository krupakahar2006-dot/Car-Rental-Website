const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const USERS_FILE = path.join(__dirname, '..', 'data', 'users.json');
const TOKEN_SECRET = process.env.TOKEN_SECRET || 'autorent-dev-secret-change-in-prod';

const hashPassword = (password) => {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return `${salt}:${derived}`;
};

const verifyPassword = (password, storedHash) => {
  if (!storedHash || typeof storedHash !== 'string') return false;
  if (!storedHash.includes(':')) {
    return password === storedHash;
  }
  const [salt, keyHex] = storedHash.split(':');
  const derived = crypto.scryptSync(String(password), salt, 64);
  const keyBuf = Buffer.from(keyHex, 'hex');
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
};

const createSignedToken = (user) => {
  const payload = Buffer.from(
    JSON.stringify({
      sub: user.id,
      email: user.email,
      role: user.role,
      iat: Date.now(),
    })
  ).toString('base64url');
  const signature = crypto
    .createHmac('sha256', TOKEN_SECRET)
    .update(payload)
    .digest('base64url');
  return `${payload}.${signature}`;
};

const readUsers = () => {
  if (!fs.existsSync(USERS_FILE)) {
    fs.writeFileSync(USERS_FILE, '[]\n', 'utf-8');
    return [];
  }
  const raw = fs.readFileSync(USERS_FILE, 'utf-8').trim();
  if (!raw) return [];
  const parsed = JSON.parse(raw);
  return Array.isArray(parsed) ? parsed : [];
};

const writeUsers = (users) => {
  fs.writeFileSync(USERS_FILE, `${JSON.stringify(users, null, 2)}\n`, 'utf-8');
};

const sanitizeUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  phone: user.phone,
  role: user.role,
});

const loginUser = (req, res) => {
  try {
    const { identifier, email, password } = req.body || {};
    const loginId = (identifier || email || '').trim().toLowerCase();

    if (!loginId || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email or phone number and password are required.',
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters long.',
      });
    }

    const users = readUsers();
    const userIndex = users.findIndex(
      (u) => u.email.toLowerCase() === loginId || u.phone === loginId
    );
    const user = userIndex >= 0 ? users[userIndex] : null;

    if (!user || !verifyPassword(password, user.password)) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email/phone or password.',
      });
    }

    // Upgrade legacy plain-text passwords to scrypt hash automatically on login
    if (!String(user.password).includes(':')) {
      users[userIndex].password = hashPassword(password);
      writeUsers(users);
    }

    return res.status(200).json({
      success: true,
      message: `Welcome back, ${user.name}!`,
      token: createSignedToken(user),
      user: sanitizeUser(user),
    });
  } catch (error) {
    console.error('Error during login:', error);
    return res.status(500).json({
      success: false,
      message: 'Login failed. Please try again.',
    });
  }
};

const registerUser = (req, res) => {
  try {
    const { name, email, phone, password } = req.body || {};
    const cleanName = (name || '').trim();
    const cleanEmail = (email || '').trim().toLowerCase();
    const cleanPhone = (phone || '').trim();

    if (!cleanName || !cleanEmail || !password) {
      return res.status(400).json({
        success: false,
        message: 'Full name, email, and password are required.',
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters long.',
      });
    }

    const users = readUsers();
    const exists = users.some(
      (u) =>
        u.email.toLowerCase() === cleanEmail ||
        (cleanPhone && u.phone && u.phone === cleanPhone)
    );

    if (exists) {
      return res.status(409).json({
        success: false,
        message: 'An account with this email or phone number already exists.',
      });
    }

    const nextId = users.reduce((max, u) => Math.max(max, Number(u.id) || 0), 0) + 1;
    const newUser = {
      id: nextId,
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      password: hashPassword(password),
      role: 'customer',
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    writeUsers(users);

    return res.status(201).json({
      success: true,
      message: `Account created! Welcome, ${newUser.name}.`,
      token: createSignedToken(newUser),
      user: sanitizeUser(newUser),
    });
  } catch (error) {
    console.error('Error during registration:', error);
    return res.status(500).json({
      success: false,
      message: 'Registration failed. Please try again.',
    });
  }
};

module.exports = {
  loginUser,
  registerUser,
};
