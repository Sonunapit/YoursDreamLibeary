const mongoose = require('mongoose');
const { Seat } = require('./seat.model');
const { SeatSlot } = require('./seatSlot.model');
const { Shift } = require('../shifts/shift.model');
const { ApiError } = require('../../utils/ApiError');
const { seatStatus } = require('./seat.status');

async function getAvailability() {
  const [seats, slots] = await Promise.all([
    Seat.find({ isEnabled: true }).sort({ number: 1 }),
    SeatSlot.find({ $nor: [{ holdExpiresAt: { $lte: new Date() } }] }).select('seat half holdExpiresAt'),
  ]);

  const list = seats.map((seat) => {
    const seatSlots = slots.filter((s) => String(s.seat) === String(seat._id));
    return { number: seat.number, reservedFor: seat.reservedFor, ...seatStatus(seatSlots) };
  });

  const count = (key) => list.filter((s) => s[key] === 'available').length;

  return {
    summary: {
      totalSeats: list.length,
      firstAvailable: count('first'),
      secondAvailable: count('second'),
      fullAvailable: count('full'),
    },
    seats: list,
  };
}

async function findSeat(number) {
  const seat = await Seat.findOne({ number: Number(number) || 0 });
  if (!seat) throw new ApiError(404, 'Seat not found');
  return seat;
}

async function findShift(code) {
  const shift = await Shift.findOne({ code });
  if (!shift) throw new ApiError(404, 'Shift not found');
  return shift;
}

// Admin ki direct booking aur student ka hold, dono yahin se hote hain
async function reserveSlots({ number, shiftCode, gender, studentName, bookingId, holdExpiresAt, session }) {
  const seat = await findSeat(number);
  const shift = await findShift(shiftCode);

  if (!seat.isEnabled) throw new ApiError(400, 'Seat is disabled');
  if (seat.reservedFor === 'girls' && gender !== 'female') {
    throw new ApiError(400, 'This seat is reserved for girls');
  }

  // TTL delete me thoda time lagta hai, isliye expired hold pehle hata do
  await SeatSlot.deleteMany({ seat: seat._id, holdExpiresAt: { $lte: new Date() } }, { session });

  const docs = shift.halves.map((half) => ({
    bookingId, seat: seat._id, half, gender, studentName, holdExpiresAt,
  }));
  await SeatSlot.insertMany(docs, { session });
  return { seat, shift };
}

async function bookSeat(number, { shift: shiftCode, gender, studentName }) {
  const bookingId = new mongoose.Types.ObjectId();
  try {
    await mongoose.connection.transaction((session) =>
      reserveSlots({ number, shiftCode, gender, studentName, bookingId, session })
    );
  } catch (err) {
    if (err.code === 11000) throw new ApiError(409, 'Seat already booked for this shift');
    throw err;
  }
}

async function freeSeat(number, code) {
  const seat = await findSeat(number);
  const shift = await findShift(code);
  const slots = await SeatSlot.find({ seat: seat._id, half: { $in: shift.halves } });

  if (!slots.length) throw new ApiError(404, 'No booking found');

  // Ek request se sirf ek hi booking free hogi, aur poori hogi
  const { bookingId } = slots[0];
  if (slots[0].holdExpiresAt) throw new ApiError(400, 'Seat is on hold, reject the request instead');
  if (await mongoose.model('Admission').exists({ bookingId, status: 'active' })) {
    throw new ApiError(400, 'Seat belongs to an active student, deactivate the admission instead');
  }
  const booking = await SeatSlot.find({ bookingId });
  const sameHalves =
    booking.length === shift.halves.length && booking.every((s) => shift.halves.includes(s.half));
  if (!sameHalves) {
    throw new ApiError(400, 'Shift does not match the booking (full booking: use FULL, half: FIRST or SECOND)');
  }

  await SeatSlot.deleteMany({ bookingId });
}

async function createSeat(data) {
  try {
    return await Seat.create(data);
  } catch (err) {
    if (err.code === 11000) throw new ApiError(409, 'Seat number already exists');
    throw err;
  }
}

async function updateSeat(number, data) {
  const seat = await findSeat(number);
  if (data.reservedFor === 'girls' && (await SeatSlot.exists({ seat: seat._id, gender: 'male' }))) {
    throw new ApiError(409, 'A boy has booked this seat, free it first');
  }
  if (data.isEnabled === false && (await SeatSlot.exists({ seat: seat._id }))) {
    throw new ApiError(409, 'Seat is booked, free it first');
  }
  seat.set(data);
  return seat.save();
}

module.exports = { getAvailability, reserveSlots, bookSeat, freeSeat, createSeat, updateSeat };
