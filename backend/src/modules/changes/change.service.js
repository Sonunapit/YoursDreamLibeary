const mongoose = require('mongoose');
const { ChangeRequest } = require('./change.model');
const { Admission } = require('../admissions/admission.model');
const { User } = require('../users/user.model');
const { Shift } = require('../shifts/shift.model');
const { SeatSlot } = require('../seats/seatSlot.model');
const { reserveSlots } = require('../seats/seat.service');
const { checkId } = require('../requests/request.service');
const { notify, notifyAdmins } = require('../notifications/notification.service');
const { ApiError } = require('../../utils/ApiError');

async function create(user, data) {
  if (!(await Admission.exists({ user: user._id, status: 'active' }))) {
    throw new ApiError(400, 'No active admission');
  }
  let change;
  try {
    change = await ChangeRequest.create({ ...data, user: user._id });
  } catch (err) {
    if (err.code === 11000) throw new ApiError(409, 'This request is already pending');
    throw err;
  }
  await notifyAdmins('change_request', `${user.name} sent a ${data.type} request`);
  return change;
}

const mine = (user) => ChangeRequest.find({ user: user._id }).sort({ createdAt: -1 });

const list = (status) =>
  ChangeRequest.find(status ? { status: String(status) } : {})
    .populate('user', 'name phone')
    .sort({ createdAt: -1 });

async function apply(change, admission, session) {
  const { type, value } = change;

  if (type === 'name') {
    admission.studentName = value;
    await User.updateOne({ _id: change.user }, { name: value }, { session });
  } else if (type === 'phone') {
    admission.contact = value; // phone hi login id hai
    await User.updateOne({ _id: change.user }, { phone: value }, { session });
  } else if (type === 'address') {
    admission.address = value;
  } else if (type === 'leave') {
    admission.status = 'inactive';
    admission.leftAt = new Date();
    await SeatSlot.deleteMany({ bookingId: admission.bookingId }, { session });
  } else {
    // Purani seat chhodo aur nayi lo. Nayi na mile to transaction sab wapas kar dega
    await SeatSlot.deleteMany({ bookingId: admission.bookingId }, { session });
    await reserveSlots({
      number: change.seatNumber, shiftCode: change.shift, gender: admission.gender,
      studentName: admission.studentName, bookingId: admission.bookingId, session,
    });
    const shift = await Shift.findOne({ code: change.shift }).session(session);
    admission.seatNumber = change.seatNumber;
    admission.shift = change.shift;
    admission.monthlyFee = admission.gender === 'female' ? shift.priceGirls : shift.priceBoys;
  }
}

async function approve(id) {
  checkId(id);
  let change;
  try {
    await mongoose.connection.transaction(async (session) => {
      change = await ChangeRequest.findOne({ _id: id, status: 'pending' }).session(session);
      if (!change) throw new ApiError(404, 'Pending request not found');

      const admission = await Admission.findOne({ user: change.user, status: 'active' }).session(session);
      if (!admission) throw new ApiError(400, 'Student is not active');

      await apply(change, admission, session);
      await admission.save({ session });
      change.status = 'approved';
      await change.save({ session });
    });
  } catch (err) {
    if (err.code === 11000) throw new ApiError(409, 'Seat or phone number already taken');
    throw err;
  }
  await notify(change.user, 'change_approved', `Your ${change.type} request is approved`);
  return change;
}

async function reject(id, reason) {
  checkId(id);
  const change = await ChangeRequest.findOneAndUpdate(
    { _id: id, status: 'pending' },
    { status: 'rejected', adminNote: reason },
    { returnDocument: 'after' }
  );
  if (!change) throw new ApiError(404, 'Pending request not found');
  await notify(change.user, 'change_rejected', `Your ${change.type} request is rejected: ${reason}`);
  return change;
}

module.exports = { create, mine, list, approve, reject };
