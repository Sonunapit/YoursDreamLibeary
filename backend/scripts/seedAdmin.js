require('dotenv').config();
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const connectDB = require('../src/config/db');
const { User } = require('../src/modules/users/user.model');

async function seed() {
  const { ADMIN_NAME = 'Admin', ADMIN_PHONE, ADMIN_PASSWORD } = process.env;

  if (!ADMIN_PHONE || !ADMIN_PASSWORD || ADMIN_PASSWORD.length < 8) {
    throw new Error('Set ADMIN_PHONE and ADMIN_PASSWORD (min 8 chars) in .env');
  }

  await connectDB();

  if (await User.exists({ phone: ADMIN_PHONE })) {
    console.log('User with this phone already exists, nothing changed');
  } else {
    const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 12);
    await User.create({ name: ADMIN_NAME, phone: ADMIN_PHONE, passwordHash, role: 'admin' });
    console.log('Admin created');
  }

  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err.message);
  process.exit(1);
});