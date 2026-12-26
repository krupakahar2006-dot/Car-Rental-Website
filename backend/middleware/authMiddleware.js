const setNoCache = (res) => {
  res.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  res.set('Pragma', 'no-cache');
};

const requireAuth = (req, res, next) => {
  setNoCache(res);
  if (!req.session || !req.session.user) {
    return res.status(401).json({
      success: false,
      message: 'Authentication required. Please log in.',
    });
  }
  return next();
};

const requireAdmin = (req, res, next) => {
  setNoCache(res);
  if (!req.session || !req.session.user) {
    return res.status(401).json({
      success: false,
      message: 'Authentication required. Please log in.',
    });
  }
  if (req.session.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Forbidden. Admin access required.',
    });
  }
  return next();
};

module.exports = {
  requireAuth,
  requireAdmin,
};
