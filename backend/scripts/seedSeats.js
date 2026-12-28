require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../src/config/db');
const { Seat } = require('../src/modules/seats/seat.model');
const { Shift } = require('../src/modules/shifts/shift.model');

const shifts = [
  { code: 'FIRST', name: '1st Shift', startTime: '08:00', endTime: '14:00', halves: [1], priceBoys: 500, priceGirls: 500 },
  { code: 'SECOND', name: '2nd Shift', startTime: '14:00', endTime: '20:00', halves: [2], priceBoys: 500, priceGirls: 500 },
  { code: 'FULL', name: 'Full Shift', startTime: '08:00', endTime: '20:00', halves: [1, 2], priceBoys: 700, priceGirls: 600 },
];

async function seed() {
  await connectDB();

  // $setOnInsert: dobara chalane par admin ke badlav overwrite nahi honge
  for (const shift of shifts) {
    await Shift.updateOne({ code: shift.code }, { $setOnInsert: shift }, { upsert: true });
  }
  for (let number = 1; number <= 54; number++) {
    await Seat.updateOne({ number }, { $setOnInsert: { number } }, { upsert: true });
  }

  console.log('3 shifts and 54 seats ready');
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
