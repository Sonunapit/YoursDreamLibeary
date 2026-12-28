const bcrypt = require('bcryptjs');
const { User } = require('../users/user.model.js');
const { ApiError } = require('../../utils/ApiError.js');

// role yahan se set nahi hota, public register hamesha student banata hai
async function register({ name, phone, password }) {
  if (await User.exists({ phone })) throw new ApiError(409, 'Phone number already registered');
  const passwordHash = await bcrypt.hash(password, 12);
  return User.create({ name, phone, passwordHash });
}

async function login({ phone, password }) {
  const user = await User.findOne({ phone }).select('+passwordHash');
  const ok = user && (await bcrypt.compare(password, user.passwordHash));
  if (!ok) throw new ApiError(401, 'Wrong phone number or password');
  return user;
}

module.exports = { register, login };
