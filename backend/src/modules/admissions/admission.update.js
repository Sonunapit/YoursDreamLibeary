const mongoose = require('mongoose');
const { z } = require('zod');
const { Admission } = require('./admission.model');
const { SeatSlot } = require('../seats/seatSlot.model');
const { Shift } = require('../shifts/shift.model');
const { reserveSlots } = require('../seats/seat.service');
const { asyncHandler } = require('../../utils/asyncHandler');
const { ApiError } = require('../../utils/ApiError');

const updateSchema = z.object({
  studentName: z.string().trim().min(2),
  fatherName: z.string().trim().min(2),
  dob: z.iso.date(),
  address: z.string().trim().min(3),
  contact: z.string().regex(/^[6-9]\d{9}$/),
  securityMoney: z.number().int().min(0),
  admissionDate: z.iso.date(),
  seatNumber: z.number().int().min(1),
  shift: z.enum(['FIRST', 'SECOND', 'FULL']),
}).partial().strict();

const update = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) throw new ApiError(400, 'Invalid id');
  let admission;
  try {
    await mongoose.connection.transaction(async (session) => {
      admission = await Admission.findOne({ _id: req.params.id, status: 'active' }).session(session);
      if (!admission) throw new ApiError(404, 'Active admission not found');

      const seatNumber = req.body.seatNumber ?? admission.seatNumber;
      const code = req.body.shift ?? admission.shift;
      if (seatNumber !== admission.seatNumber || code !== admission.shift) {
        await SeatSlot.deleteMany({ bookingId: admission.bookingId }, { session });
        await reserveSlots({ number: seatNumber, shiftCode: code, gender: admission.gender,
          studentName: admission.studentName, bookingId: admission.bookingId, session });
        const shift = await Shift.findOne({ code }).session(session);
        admission.monthlyFee = admission.gender === 'female' ? shift.priceGirls : shift.priceBoys;
      }
      admission.set(req.body);
      await admission.save({ session });
    });
  } catch (err) {
    if (err.code === 11000) throw new ApiError(409, 'Seat already booked');
    throw err;
  }
  res.json({ admission });
});

module.exports = { update, updateSchema };