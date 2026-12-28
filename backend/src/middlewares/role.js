const { ApiError } = require('../utils/ApiError.js');

const requireRole = (...roles) => (req, res, next) =>
  roles.includes(req.user?.role) ? next() : next(new ApiError(403, 'Access denied'));

module.exports = { requireRole };
