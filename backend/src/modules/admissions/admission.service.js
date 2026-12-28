const mongoose = require('mongoose');
const { Admission } = require('./admission.model');
const { SeatRequest } = require('../requests/request.model');
const { SeatSlot } = require('../seats/seatSlot.model');
const { Shift } = require('../shifts/shift.model');
const { User } = require('../users/user.model');
const { checkId } = require('../requests/request.service');
const { ApiError } = require('../../utils/ApiError');
const { reserveSlots } = require('../seats/seat.service');

async function approve(requestId, form) {
  checkId(requestId);
  let admission;

  try {
    await mongoose.connection.transaction(async (session) => {
      const request = await SeatRequest.findOne({
        _id: requestId, status: 'pending', expiresAt: { $gt: new Date() },
      }).session(session);
      if (!request) throw new ApiError(404, 'Pending request not found (ya hold expire ho gaya)');

      const user = await User.findById(request.user).session(session);
      const { seatNumber, shift: code, gender } = form; // admin ka dala hua data
      const shift = await Shift.findOne({ code }).session(session);
      if (!user || !shift) throw new ApiError(404, 'User or shift not found');

      const changed =
        seatNumber !== request.seatNumber ||
        code !== request.shift ||
        gender !== request.gender;

      if (changed) {
        // purana hold hatao, nayi seat book karo
        await SeatSlot.deleteMany({ bookingId: request._id }, { session });
        await reserveSlots({
          number: seatNumber,
          shiftCode: code,
          gender,
          studentName: form.studentName,
          bookingId: request._id,
          session,
        });
      } else {
        // hold ko pakki booking banao
        const result = await SeatSlot.updateMany(
          { bookingId: request._id },
          { $unset: { holdExpiresAt: 1 }, $set: { studentName: form.studentName } },
          { session }
        );
        if (result.matchedCount !== shift.halves.length) throw new ApiError(409, 'Seat hold not found');
      }

      [admission] = await Admission.create(
        [{
          ...form,
          admissionDate: form.admissionDate || new Date(),
          user: user._id,
          bookingId: request._id,
          monthlyFee: form.monthlyFee ?? (gender === 'female' ? shift.priceGirls : shift.priceBoys),
        }],
        { session }
      );

      request.set({ seatNumber, shift: code, gender, status: 'approved' });
      await request.save({ session });
    });
  } catch (err) {
    if (err.code === 11000) {
      throw new ApiError(409, 'Admission number used, student already active ya seat booked');
    }
    throw err;
  }
  return admission;
}

const list = (status) =>
  Admission.find(status ? { status: String(status) } : {}).sort({ createdAt: -1 });

const mine = (user) => Admission.find({ user: user._id }).sort({ createdAt: -1 });

async function deactivate(id) {
  checkId(id);
  await mongoose.connection.transaction(async (session) => {
    const admission = await Admission.findOneAndUpdate(
      { _id: id, status: 'active' },
      { status: 'inactive', leftAt: new Date() },
      { session }
    );
    if (!admission) throw new ApiError(404, 'Active admission not found');
    await SeatSlot.deleteMany({ bookingId: admission.bookingId }, { session });
  });
}

module.exports = { approve, list, mine, deactivate };