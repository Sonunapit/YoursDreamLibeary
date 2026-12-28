const jwt = require('jsonwebtoken');
const { env } = require('../config/env.js');

const maxAge = 7 * 24 * 60 * 60 * 1000; // 7 din

const cookieOptions = { httpOnly: true, secure: env.isProd, sameSite: 'lax' };

function setAuthCookie(res, userId) {
  const token = jwt.sign({ sub: userId }, env.jwtSecret, { expiresIn: '7d' });
  res.cookie('token', token, { ...cookieOptions, maxAge });
}

const verifyToken = (token) => jwt.verify(token, env.jwtSecret);

module.exports = { cookieOptions, setAuthCookie, verifyToken };
