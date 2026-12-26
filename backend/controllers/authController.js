const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const { OAuth2Client } = require('google-auth-library');
const { sendOtpEmail } = require('../utils/mailer');

const USERS_FILE = path.join(__dirname, '..', 'data', 'users.json');
const OTP_TTL_MS = 15 * 60 * 1000;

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

const generateOtp = () => String(crypto.randomInt(100000, 999999));

const verifyPassword = (password, storedHash) => {
  if (!storedHash || typeof storedHash !== 'string') return false;
  if (storedHash.startsWith('$2')) {
    return bcrypt.compareSync(String(password), storedHash);
  }
  if (storedHash.includes(':')) {
    const [salt, keyHex] = storedHash.split(':');
    const derived = crypto.scryptSync(String(password), salt, 64);
    const keyBuf = Buffer.from(keyHex, 'hex');
    if (derived.length !== keyBuf.length) return false;
    return crypto.timingSafeEqual(derived, keyBuf);
  }
  return password === storedHash;
};

const sanitizeUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  phone: user.phone || '',
  role: user.role === 'admin' ? 'admin' : 'user',
  emailVerified: user.emailVerified !== false,
  authProvider: user.authProvider || 'local',
  avatar: user.avatar || '',
  createdAt: user.createdAt || null,
});

const getNextUserId = (users) =>
  users.reduce((max, u) => {
    const num = Number(u.id);
    return Number.isFinite(num) ? Math.max(max, num) : max;
  }, 0) + 1;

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

    if (String(password).length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters long.',
      });
    }

    const users = readUsers();
    const userIndex = users.findIndex(
      (u) =>
        (u.email && u.email.toLowerCase() === loginId) ||
        (u.phone && u.phone === loginId)
    );

    if (userIndex === -1) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email/phone or password.',
      });
    }

    const user = users[userIndex];
    const hash = user.passwordHash || user.password;
    if (!verifyPassword(password, hash)) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email/phone or password.',
      });
    }

    if (user.emailVerified === false) {
      return res.status(403).json({
        success: false,
        requiresVerification: true,
        email: user.email,
        message: 'Please verify your email address with the OTP code before signing in.',
      });
    }

    if (!String(hash).startsWith('$2')) {
      users[userIndex].passwordHash = bcrypt.hashSync(String(password), 10);
      delete users[userIndex].password;
      writeUsers(users);
    }

    const safeUser = sanitizeUser(users[userIndex]);
    req.session.user = safeUser;

    return req.session.save((saveErr) => {
      if (saveErr) {
        console.error('Session save error:', saveErr);
        return res.status(500).json({
          success: false,
          message: 'Failed to create session.',
        });
      }
      return res.status(200).json({
        success: true,
        message: `Welcome back, ${safeUser.name}!`,
        user: safeUser,
      });
    });
  } catch (error) {
    console.error('Error during login:', error);
    return res.status(500).json({
      success: false,
      message: 'Login failed. Please try again.',
    });
  }
};

const registerUser = async (req, res) => {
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

    if (String(password).length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters long.',
      });
    }

    const users = readUsers();
    const exists = users.some(
      (u) =>
        (u.email && u.email.toLowerCase() === cleanEmail) ||
        (cleanPhone && u.phone && u.phone === cleanPhone)
    );

    if (exists) {
      return res.status(400).json({
        success: false,
        message: 'An account with this email or phone number already exists.',
      });
    }

    const otpCode = generateOtp();
    const otpExpiry = Date.now() + OTP_TTL_MS;

    const newUser = {
      id: getNextUserId(users),
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      passwordHash: bcrypt.hashSync(String(password), 10),
      role: 'user',
      authProvider: 'local',
      emailVerified: false,
      otpCode,
      otpExpiry,
      resetToken: null,
      resetTokenExpiry: null,
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    writeUsers(users);

    let mailResult = { sent: false, fallback: true };
    try {
      mailResult = await sendOtpEmail({
        to: cleanEmail,
        name: cleanName,
        otp: otpCode,
        purpose: 'Email Verification',
      });
    } catch (mailErr) {
      console.error('Failed to send verification OTP email:', mailErr.message);
      mailResult = { sent: false, fallback: true };
    }

    return res.status(201).json({
      success: true,
      requiresVerification: true,
      email: cleanEmail,
      emailSent: mailResult.sent,
      message: mailResult.sent
        ? 'A 6-digit verification code has been sent to your email.'
        : 'Account created! Enter the verification OTP below to verify your email.',
      ...(mailResult.fallback ? { demoOtp: otpCode } : {}),
    });
  } catch (error) {
    console.error('Error during registration:', error);
    return res.status(500).json({
      success: false,
      message: 'Registration failed. Please try again.',
    });
  }
};

const verifyEmailOtp = (req, res) => {
  try {
    const cleanEmail = ((req.body && req.body.email) || '').trim().toLowerCase();
    const submittedOtp = String((req.body && req.body.otp) || '').trim();

    if (!cleanEmail || !submittedOtp) {
      return res.status(400).json({
        success: false,
        message: 'Email and 6-digit OTP code are required.',
      });
    }

    const users = readUsers();
    const userIndex = users.findIndex(
      (u) => u.email && u.email.toLowerCase() === cleanEmail
    );

    if (userIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Account not found.',
      });
    }

    const user = users[userIndex];
    if (user.emailVerified !== false) {
      const safeAlready = sanitizeUser(user);
      req.session.user = safeAlready;
      return req.session.save(() =>
        res.status(200).json({
          success: true,
          message: 'Email is already verified.',
          user: safeAlready,
        })
      );
    }

    if (!user.otpCode || String(user.otpCode) !== submittedOtp) {
      return res.status(400).json({
        success: false,
        message: 'Invalid OTP code. Please check and try again.',
      });
    }

    if (!user.otpExpiry || Date.now() > Number(user.otpExpiry)) {
      return res.status(400).json({
        success: false,
        message: 'OTP code has expired. Please request a new code.',
      });
    }

    users[userIndex].emailVerified = true;
    users[userIndex].otpCode = null;
    users[userIndex].otpExpiry = null;
    writeUsers(users);

    const safeUser = sanitizeUser(users[userIndex]);
    req.session.user = safeUser;

    return req.session.save((saveErr) => {
      if (saveErr) {
        console.error('Session save error after OTP verification:', saveErr);
        return res.status(200).json({
          success: true,
          message: 'Email verified successfully! Please sign in.',
          user: safeUser,
        });
      }
      return res.status(200).json({
        success: true,
        message: `Email verified! Welcome, ${safeUser.name}.`,
        user: safeUser,
      });
    });
  } catch (error) {
    console.error('Error verifying email OTP:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to verify OTP code.',
    });
  }
};

const resendVerificationOtp = async (req, res) => {
  try {
    const cleanEmail = ((req.body && req.body.email) || '').trim().toLowerCase();
    if (!cleanEmail) {
      return res.status(400).json({
        success: false,
        message: 'Email address is required.',
      });
    }

    const users = readUsers();
    const userIndex = users.findIndex(
      (u) => u.email && u.email.toLowerCase() === cleanEmail
    );

    if (userIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'No account found with that email address.',
      });
    }

    const user = users[userIndex];
    if (user.emailVerified !== false) {
      return res.status(400).json({
        success: false,
        message: 'This email address is already verified. Please sign in.',
      });
    }

    const otpCode = generateOtp();
    users[userIndex].otpCode = otpCode;
    users[userIndex].otpExpiry = Date.now() + OTP_TTL_MS;
    writeUsers(users);

    let mailResult = { sent: false, fallback: true };
    try {
      mailResult = await sendOtpEmail({
        to: cleanEmail,
        name: user.name,
        otp: otpCode,
        purpose: 'Email Verification',
      });
    } catch (mailErr) {
      console.error('Failed to resend OTP email:', mailErr.message);
      mailResult = { sent: false, fallback: true };
    }

    return res.status(200).json({
      success: true,
      emailSent: mailResult.sent,
      message: mailResult.sent
        ? 'A new 6-digit OTP has been sent to your email.'
        : 'A new OTP code was generated.',
      ...(mailResult.fallback ? { demoOtp: otpCode } : {}),
    });
  } catch (error) {
    console.error('Error resending OTP:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to resend OTP code.',
    });
  }
};

const googleLogin = async (req, res) => {
  try {
    const clientId = (process.env.GOOGLE_CLIENT_ID || '').trim();
    const credential = req.body && req.body.credential ? String(req.body.credential).trim() : '';

    if (!clientId) {
      return res.status(503).json({
        success: false,
        message: 'Google Sign-In is not configured yet on the server. Add GOOGLE_CLIENT_ID to backend/.env.',
      });
    }

    if (!credential) {
      return res.status(400).json({
        success: false,
        message: 'Google credential token is required.',
      });
    }

    const googleClient = new OAuth2Client(clientId);
    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: clientId,
    });
    const payload = ticket.getPayload();

    if (!payload || !payload.email) {
      return res.status(401).json({
        success: false,
        message: 'Invalid Google account response.',
      });
    }

    if (payload.email_verified === false) {
      return res.status(401).json({
        success: false,
        message: 'Your Google email is not verified.',
      });
    }

    const cleanEmail = payload.email.trim().toLowerCase();
    const displayName = (payload.name || cleanEmail.split('@')[0]).trim();
    const users = readUsers();
    let userIndex = users.findIndex(
      (u) => u.email && u.email.toLowerCase() === cleanEmail
    );

    if (userIndex === -1) {
      const randomPassword = crypto.randomBytes(24).toString('hex');
      const newUser = {
        id: getNextUserId(users),
        name: displayName,
        email: cleanEmail,
        phone: '',
        passwordHash: bcrypt.hashSync(randomPassword, 10),
        role: 'user',
        authProvider: 'google',
        googleId: payload.sub || '',
        avatar: payload.picture || '',
        emailVerified: true,
        otpCode: null,
        otpExpiry: null,
        resetToken: null,
        resetTokenExpiry: null,
        createdAt: new Date().toISOString(),
      };
      users.push(newUser);
      userIndex = users.length - 1;
      writeUsers(users);
    } else {
      let dirty = false;
      if (users[userIndex].emailVerified === false) {
        users[userIndex].emailVerified = true;
        users[userIndex].otpCode = null;
        users[userIndex].otpExpiry = null;
        dirty = true;
      }
      if (!users[userIndex].googleId && payload.sub) {
        users[userIndex].googleId = payload.sub;
        dirty = true;
      }
      if (!users[userIndex].avatar && payload.picture) {
        users[userIndex].avatar = payload.picture;
        dirty = true;
      }
      if (dirty) {
        writeUsers(users);
      }
    }

    const safeUser = sanitizeUser(users[userIndex]);
    req.session.user = safeUser;

    return req.session.save((saveErr) => {
      if (saveErr) {
        console.error('Session save error during Google login:', saveErr);
        return res.status(500).json({
          success: false,
          message: 'Failed to create session.',
        });
      }
      return res.status(200).json({
        success: true,
        message: `Welcome, ${safeUser.name}!`,
        user: safeUser,
      });
    });
  } catch (error) {
    console.error('Error during Google sign-in:', error.message);
    return res.status(401).json({
      success: false,
      message: 'Google authentication failed. Please try again.',
    });
  }
};

const forgotPassword = async (req, res) => {
  try {
    const cleanEmail = ((req.body && req.body.email) || '').trim().toLowerCase();
    if (!cleanEmail) {
      return res.status(400).json({
        success: false,
        message: 'Please enter your registered email address.',
      });
    }

    const users = readUsers();
    const userIndex = users.findIndex(
      (u) => u.email && u.email.toLowerCase() === cleanEmail
    );

    if (userIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'No account found with that email address.',
      });
    }

    const resetToken = generateOtp();
    const resetTokenExpiry = Date.now() + OTP_TTL_MS;

    users[userIndex].resetToken = resetToken;
    users[userIndex].resetTokenExpiry = resetTokenExpiry;
    writeUsers(users);

    let mailResult = { sent: false, fallback: true };
    try {
      mailResult = await sendOtpEmail({
        to: cleanEmail,
        name: users[userIndex].name,
        otp: resetToken,
        purpose: 'Password Reset',
      });
    } catch (mailErr) {
      console.error('Failed to send reset OTP email:', mailErr.message);
      mailResult = { sent: false, fallback: true };
    }

    return res.status(200).json({
      success: true,
      emailSent: mailResult.sent,
      message: mailResult.sent
        ? 'A 6-digit password reset code has been sent to your email.'
        : 'Reset code generated (valid for 15 minutes).',
      ...(mailResult.fallback ? { demoResetToken: resetToken } : {}),
    });
  } catch (error) {
    console.error('Error in forgotPassword:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to generate reset code.',
    });
  }
};

const resetPassword = (req, res) => {
  try {
    const { email, token, resetToken, newPassword, password } = req.body || {};
    const cleanEmail = (email || '').trim().toLowerCase();
    const submittedToken = String(token || resetToken || '').trim();
    const nextPassword = String(newPassword || password || '');

    if (!cleanEmail || !submittedToken || !nextPassword) {
      return res.status(400).json({
        success: false,
        message: 'Email, reset code, and new password are required.',
      });
    }

    if (nextPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'New password must be at least 6 characters long.',
      });
    }

    const users = readUsers();
    const userIndex = users.findIndex(
      (u) => u.email && u.email.toLowerCase() === cleanEmail
    );

    if (userIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Account not found.',
      });
    }

    const user = users[userIndex];
    if (!user.resetToken || String(user.resetToken) !== submittedToken) {
      return res.status(400).json({
        success: false,
        message: 'Invalid reset code.',
      });
    }

    if (!user.resetTokenExpiry || Date.now() > Number(user.resetTokenExpiry)) {
      return res.status(400).json({
        success: false,
        message: 'Reset code has expired. Please request a new one.',
      });
    }

    users[userIndex].passwordHash = bcrypt.hashSync(nextPassword, 10);
    delete users[userIndex].password;
    users[userIndex].resetToken = null;
    users[userIndex].resetTokenExpiry = null;
    writeUsers(users);

    return res.status(200).json({
      success: true,
      message: 'Password reset successfully. You can now log in.',
    });
  } catch (error) {
    console.error('Error in resetPassword:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to reset password.',
    });
  }
};

const logoutUser = (req, res) => {
  if (!req.session) {
    res.clearCookie('autorent.sid');
    return res.status(200).json({ success: true, message: 'Logged out.' });
  }
  return req.session.destroy((err) => {
    res.clearCookie('autorent.sid', {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
    });
    if (err) {
      console.error('Error destroying session:', err);
      return res.status(500).json({ success: false, message: 'Failed to log out.' });
    }
    return res.status(200).json({ success: true, message: 'Logged out successfully.' });
  });
};

const getCurrentUser = (req, res) => {
  res.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  res.set('Pragma', 'no-cache');
  if (!req.session || !req.session.user) {
    return res.status(200).json({
      success: true,
      authenticated: false,
      user: null,
    });
  }
  return res.status(200).json({
    success: true,
    authenticated: true,
    user: req.session.user,
  });
};

const getAllUsers = (req, res) => {
  try {
    const users = readUsers()
      .filter((u) => u.role !== 'admin')
      .map(sanitizeUser);
    return res.status(200).json(users);
  } catch (error) {
    console.error('Error loading users:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to load users.',
    });
  }
};

const updateUserByAdmin = (req, res) => {
  try {
    const targetId = String(req.params.id || '').trim();
    const { name, email, phone, newPassword } = req.body || {};

    const users = readUsers();
    const userIndex = users.findIndex((u) => String(u.id) === targetId);
    if (userIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'User not found.',
      });
    }

    const user = users[userIndex];
    const cleanName = name !== undefined ? String(name).trim() : user.name;
    const cleanEmail = email !== undefined ? String(email).trim().toLowerCase() : user.email;
    const cleanPhone = phone !== undefined ? String(phone).trim() : (user.phone || '');

    if (!cleanName || !cleanEmail) {
      return res.status(400).json({
        success: false,
        message: 'Name and email are required.',
      });
    }

    const duplicate = users.some(
      (u, idx) =>
        idx !== userIndex &&
        u.email &&
        u.email.toLowerCase() === cleanEmail
    );
    if (duplicate) {
      return res.status(400).json({
        success: false,
        message: 'Another account already uses this email address.',
      });
    }

    if (newPassword !== undefined && String(newPassword) !== '') {
      if (String(newPassword).length < 6) {
        return res.status(400).json({
          success: false,
          message: 'New password must be at least 6 characters long.',
        });
      }
      users[userIndex].passwordHash = bcrypt.hashSync(String(newPassword), 10);
      delete users[userIndex].password;
      users[userIndex].resetToken = null;
      users[userIndex].resetTokenExpiry = null;
    }

    users[userIndex].name = cleanName;
    users[userIndex].email = cleanEmail;
    users[userIndex].phone = cleanPhone;
    writeUsers(users);

    return res.status(200).json({
      success: true,
      message: 'User updated successfully.',
      user: sanitizeUser(users[userIndex]),
    });
  } catch (error) {
    console.error('Error updating user by admin:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to update user.',
    });
  }
};

const updateAdminProfile = (req, res) => {
  try {
    const adminId = req.session && req.session.user ? String(req.session.user.id) : '';
    const { name, email, newPassword } = req.body || {};

    const users = readUsers();
    const userIndex = users.findIndex((u) => String(u.id) === adminId && u.role === 'admin');
    if (userIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Admin account not found.',
      });
    }

    const admin = users[userIndex];
    const cleanName = name !== undefined ? String(name).trim() : admin.name;
    const cleanEmail = email !== undefined ? String(email).trim().toLowerCase() : admin.email;

    if (!cleanName || !cleanEmail) {
      return res.status(400).json({
        success: false,
        message: 'Username/name and email are required.',
      });
    }

    const duplicate = users.some(
      (u, idx) =>
        idx !== userIndex &&
        u.email &&
        u.email.toLowerCase() === cleanEmail
    );
    if (duplicate) {
      return res.status(400).json({
        success: false,
        message: 'Another account already uses this email address.',
      });
    }

    if (newPassword !== undefined && String(newPassword) !== '') {
      if (String(newPassword).length < 6) {
        return res.status(400).json({
          success: false,
          message: 'New password must be at least 6 characters long.',
        });
      }
      users[userIndex].passwordHash = bcrypt.hashSync(String(newPassword), 10);
      delete users[userIndex].password;
      users[userIndex].resetToken = null;
      users[userIndex].resetTokenExpiry = null;
    }

    users[userIndex].name = cleanName;
    users[userIndex].email = cleanEmail;
    writeUsers(users);

    const safeAdmin = sanitizeUser(users[userIndex]);
    req.session.user = safeAdmin;

    return req.session.save((saveErr) => {
      if (saveErr) {
        console.error('Session save error after admin update:', saveErr);
      }
      return res.status(200).json({
        success: true,
        message: 'Admin account updated successfully.',
        user: safeAdmin,
      });
    });
  } catch (error) {
    console.error('Error updating admin profile:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to update admin account.',
    });
  }
};

const getProfile = (req, res) => {
  try {
    const userId = req.session && req.session.user ? String(req.session.user.id) : '';
    const users = readUsers();
    const user = users.find((u) => String(u.id) === userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User profile not found.',
      });
    }
    return res.status(200).json({
      success: true,
      user: sanitizeUser(user),
    });
  } catch (error) {
    console.error('Error loading profile:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to load profile.',
    });
  }
};

const updateProfile = (req, res) => {
  try {
    const userId = req.session && req.session.user ? String(req.session.user.id) : '';
    const { name, email, phone, avatar } = req.body || {};

    const users = readUsers();
    const userIndex = users.findIndex((u) => String(u.id) === userId);
    if (userIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'User profile not found.',
      });
    }

    const user = users[userIndex];
    const cleanName = name !== undefined ? String(name).trim() : user.name;
    const cleanEmail = email !== undefined ? String(email).trim().toLowerCase() : user.email;
    const cleanPhone = phone !== undefined ? String(phone).trim() : (user.phone || '');
    const cleanAvatar = avatar !== undefined ? String(avatar).trim() : (user.avatar || '');

    if (!cleanName) {
      return res.status(400).json({
        success: false,
        message: 'Full name is required.',
      });
    }

    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.',
      });
    }

    const duplicate = users.some(
      (u, idx) =>
        idx !== userIndex &&
        ((u.email && u.email.toLowerCase() === cleanEmail) ||
          (cleanPhone && u.phone && u.phone === cleanPhone))
    );
    if (duplicate) {
      return res.status(400).json({
        success: false,
        message: 'Another account already uses this email or phone number.',
      });
    }

    users[userIndex].name = cleanName;
    users[userIndex].email = cleanEmail;
    users[userIndex].phone = cleanPhone;
    users[userIndex].avatar = cleanAvatar;
    writeUsers(users);

    const safeUser = sanitizeUser(users[userIndex]);
    req.session.user = safeUser;

    return req.session.save((saveErr) => {
      if (saveErr) {
        console.error('Session save error after profile update:', saveErr);
      }
      return res.status(200).json({
        success: true,
        message: 'Profile updated successfully.',
        user: safeUser,
      });
    });
  } catch (error) {
    console.error('Error updating profile:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to update profile.',
    });
  }
};

const changePassword = (req, res) => {
  try {
    const userId = req.session && req.session.user ? String(req.session.user.id) : '';
    const { currentPassword, newPassword } = req.body || {};

    if (!newPassword || String(newPassword).length < 6) {
      return res.status(400).json({
        success: false,
        message: 'New password must be at least 6 characters long.',
      });
    }

    const users = readUsers();
    const userIndex = users.findIndex((u) => String(u.id) === userId);
    if (userIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Account not found.',
      });
    }

    const user = users[userIndex];
    const hash = user.passwordHash || user.password;

    if (user.authProvider !== 'google') {
      if (!currentPassword) {
        return res.status(400).json({
          success: false,
          message: 'Current password is required.',
        });
      }
      if (!verifyPassword(currentPassword, hash)) {
        return res.status(400).json({
          success: false,
          message: 'Current password is incorrect.',
        });
      }
    }

    users[userIndex].passwordHash = bcrypt.hashSync(String(newPassword), 10);
    delete users[userIndex].password;
    users[userIndex].resetToken = null;
    users[userIndex].resetTokenExpiry = null;
    writeUsers(users);

    return res.status(200).json({
      success: true,
      message: 'Password changed successfully.',
    });
  } catch (error) {
    console.error('Error changing password:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to change password.',
    });
  }
};

module.exports = {
  loginUser,
  registerUser,
  verifyEmailOtp,
  resendVerificationOtp,
  googleLogin,
  forgotPassword,
  resetPassword,
  logoutUser,
  getCurrentUser,
  getProfile,
  updateProfile,
  changePassword,
  getAllUsers,
  updateUserByAdmin,
  updateAdminProfile,
};
