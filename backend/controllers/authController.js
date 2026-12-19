const { readJsonFile } = require('../data/storage');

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

    const users = readJsonFile('users.json');
    const user = users.find(
      (u) => u.email.toLowerCase() === loginId || u.phone === loginId
    );

    if (!user || user.password !== password) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email/phone or password.',
      });
    }

    return res.status(200).json({
      success: true,
      message: `Welcome back, ${user.name}!`,
      token: `mock-token-${user.id}-${Date.now()}`,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    });
  } catch (error) {
    console.error('Error during login:', error);
    return res.status(500).json({
      success: false,
      message: 'Login failed. Please try again.',
    });
  }
};

module.exports = {
  loginUser,
};
