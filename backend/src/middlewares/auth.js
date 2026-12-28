const { User } = require('../modules/users/user.model.js');
const { ApiError } = require('../utils/ApiError.js');
const { asyncHandler } = require('../utils/asyncHandler.js');
const { verifyToken } = require('../utils/token.js');

const requireAuth = asyncHandler(async (req, res, next) => {
  const token = req.cookies?.token;
  if (!token) throw new ApiError(401, 'Please login');

  let payload;
  try {
    payload = verifyToken(token);
  } catch {
    throw new ApiError(401, 'Session expired, login again');
  }

  const user = await User.findById(payload.sub);
  if (!user) throw new ApiError(401, 'User not found');

  // Password reset ya change ke baad purana login band
  if (user.passwordChangedAt && payload.iat < Math.floor(user.passwordChangedAt.getTime() / 1000)) {
    throw new ApiError(401, 'Password changed, login again');
  }

  req.user = user;
  next();
});

module.exports = { requireAuth };