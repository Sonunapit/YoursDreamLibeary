require('dotenv').config();
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const connectToDB = require('../src/config/db');
const { User } = require('../src/modules/users/user.model');

async function main() {
  const [phone, password] = process.argv.slice(2);
  await connectToDB();

  if (!phone || !password || password.length < 8) {
    console.log('Students:');
    for (const u of await User.find({ role: 'student' })) console.log(u.name, u.phone);
  } else {
    const user = await User.findOneAndUpdate({ phone }, { passwordHash: await bcrypt.hash(password, 12) });
    console.log(user ? `Password set: ${user.name}` : 'Is phone ka koi user nahi hai');
  }
  await mongoose.disconnect();
}

main().catch((err) => console.error(err.message));