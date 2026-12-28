const mongoose = require('mongoose');
const { SeatRequest } = require('./request.model');
const { SeatSlot } = require('../seats/seatSlot.model');
const { Admission } = require('../admissions/admission.model');
const { reserveSlots } = require('../seats/seat.service');
const { ApiError } = require('../../utils/ApiError');

const HOLD_MS = 48 * 60 * 60 * 1000;

const expireOld = () =>
  SeatRequest.updateMany({ status: 'pending', expiresAt: { $lte: new Date() } }, { status: 'expired' });

async function createRequest(user, { seatNumber, shift, gender }) {
  await expireOld();
  if (await Admission.exists({ user: user._id, status: 'active' })) {
    throw new ApiError(409, 'You already have an active admission');
  }
  if (await SeatRequest.exists({ user: user._id, status: 'pending' })) {
    throw new ApiError(409, 'You already have a pending request');
  }

  const _id = new mongoose.Types.ObjectId();
  const expiresAt = new Date(Date.now() + HOLD_MS);

  try {
    await mongoose.connection.transaction(async (session) => {
      await reserveSlots({
        number: seatNumber, shiftCode: shift, gender, studentName: user.name,
        bookingId: _id, holdExpiresAt: expiresAt, session,
      });
      await SeatRequest.create([{ _id, user: user._id, seatNumber, shift, gender, expiresAt }], { session });
    });
  } catch (err) {
    if (err.code === 11000) throw new ApiError(409, 'Seat already taken or request already pending');
    throw err;
  }
  return SeatRequest.findById(_id);
}

async function myRequests(user) {
  await expireOld();
  return SeatRequest.find({ user: user._id }).sort({ createdAt: -1 });
}

async function listRequests(status) {
  await expireOld();
  const filter = status ? { status: String(status) } : {};
  return SeatRequest.find(filter).populate('user', 'name phone').sort({ createdAt: -1 });
}

// Reject (admin) aur cancel (student): request band, seat free
async function closeRequest(filter, update) {
  await mongoose.connection.transaction(async (session) => {
    const request = await SeatRequest.findOneAndUpdate(
      { ...filter, status: 'pending' }, update, { session }
    );
    if (!request) throw new ApiError(404, 'Pending request not found');
    await SeatSlot.deleteMany({ bookingId: request._id }, { session });
  });
}

function checkId(id) {
  if (!mongoose.isValidObjectId(id)) throw new ApiError(400, 'Invalid id');
  return id;
}

const cancelRequest = (user, id) =>
  closeRequest({ _id: checkId(id), user: user._id }, { status: 'cancelled' });

const rejectRequest = (id, reason) =>
  closeRequest({ _id: checkId(id) }, { status: 'rejected', adminNote: reason });

module.exports = { createRequest, myRequests, listRequests, cancelRequest, rejectRequest, checkId };
