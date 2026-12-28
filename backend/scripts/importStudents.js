require('dotenv').config();
const fs = require('fs');
const crypto = require('crypto');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs'); // bcrypt ho to 'bcrypt'
const { parse } = require('csv-parse/sync');
const { User } = require('../src/modules/users/user.model');
const { Admission } = require('../src/modules/admissions/admission.model');
const { Shift } = require('../src/modules/shifts/shift.model');
const { reserveSlots } = require('../src/modules/seats/seat.service');

const [file, flag] = process.argv.slice(2);
const SAVE = flag === '--save';
const DRY = new Error('dry run');

const toDate = (s, name) => {
  const m = /^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/.exec(s || '');
  const x = m && new Date(Date.UTC(+m[3], m[2] - 1, +m[1]));
  if (!x || x.getUTCDate() !== +m[1] || x.getUTCMonth() !== m[2] - 1) throw new Error(`${name} galat`);
  return x;
};

async function addStudent(r, session) {
  if (await Admission.findOne({ admissionNo: r.admissionNo }).session(session)) return 'pehle se hai';
  if (!/^[6-9]\d{9}$/.test(r.phone)) throw new Error('phone galat');
  if (!['active', 'inactive'].includes(r.status)) throw new Error('status galat');
  const shift = await Shift.findOne({ code: r.shift }).session(session);
  if (!shift) throw new Error('shift galat');

  let user = await User.findOne({ phone: r.phone }).session(session);
  if (user?.role === 'admin') throw new Error('ye admin ka phone hai');
  if (!user) {
    if (r.password && r.password.length < 8) throw new Error('password 8 akshar se chhota hai');
    const passwordHash = await bcrypt.hash(r.password || crypto.randomUUID(), 12);
    [user] = await User.create([{ name: r.studentName, phone: r.phone, passwordHash }], { session });
  }

  const bookingId = new mongoose.Types.ObjectId();
  const active = r.status === 'active';
  if (active) {
    await reserveSlots({
      number: Number(r.seatNumber), shiftCode: r.shift, gender: r.gender,
      studentName: r.studentName, bookingId, session,
    });
  }

  await Admission.create([{
    admissionNo: r.admissionNo, user: user._id, bookingId,
    studentName: r.studentName, fatherName: r.fatherName,
    dob: toDate(r.dob, 'dob'), gender: r.gender, contact: r.phone, address: r.address,
    seatNumber: Number(r.seatNumber), shift: r.shift,
    monthlyFee: r.monthlyFee ? Number(r.monthlyFee) : r.gender === 'female' ? shift.priceGirls : shift.priceBoys,
    securityMoney: Number(r.securityMoney || 0),
    admissionDate: toDate(r.admissionDate, 'admissionDate'),
    status: r.status,
    leftAt: active ? undefined : toDate(r.leftDate, 'leftDate'),
  }], { session });
  return SAVE ? 'add ho gaya' : 'OK';
}

(async () => {
  const rows = parse(fs.readFileSync(file, 'utf8'), { bom: true, columns: true, trim: true, skip_empty_lines: true });
  await mongoose.connect(process.env.MONGO_URI);
  for (const [i, r] of rows.entries()) {
    let msg;
    try {
      await mongoose.connection.transaction(async (session) => {
        msg = await addStudent(r, session);
        if (!SAVE) throw DRY;
      });
    } catch (e) {
      if (e !== DRY) msg = 'FAIL - ' + e.message;
    }
    console.log(`Row ${i + 2} ${r.studentName}: ${msg}`);
  }
  await mongoose.disconnect();
})().catch((e) => { console.error(e.message); process.exit(1); });