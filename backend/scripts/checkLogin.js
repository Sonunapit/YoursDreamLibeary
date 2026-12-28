require('dotenv').config();
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const connectToDB = require('../src/config/db');
const { User } = require('../src/modules/users/user.model');

async function main() {
  const [phone, password] = process.argv.slice(2);
  await connectToDB();
  const user = await User.findOne({ phone }).select('+passwordHash');
  if (!user) console.log('Is phone ka koi user nahi hai');
  else console.log(user.name, user.role, 'password match:', await bcrypt.compare(password, user.passwordHash));
  await mongoose.disconnect();
}

main().catch((err) => console.error(err.message));