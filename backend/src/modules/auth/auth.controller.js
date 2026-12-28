const { asyncHandler } = require('../../utils/asyncHandler.js');
const { cookieOptions, setAuthCookie } = require('../../utils/token.js');
const authService = require('./auth.service.js');

const register = asyncHandler(async (req, res) => {
  const user = await authService.register(req.body);
  setAuthCookie(res, user.id);
  res.status(201).json({ user });
});

const login = asyncHandler(async (req, res) => {
  const user = await authService.login(req.body);
  setAuthCookie(res, user.id);
  res.json({ user });
});

const logout = (req, res) => {
  res.clearCookie('token', cookieOptions);
  res.json({ message: 'Logged out' });
};

const me = (req, res) => res.json({ user: req.user });

module.exports = { register, login, logout, me };
