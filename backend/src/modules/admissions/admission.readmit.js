const mongoose = require('mongoose');
const { z } = require('zod');
const { Admission } = require('./admission.model');
const { Shift } = require('../shifts/shift.model');
const { reserveSlots } = require('../seats/seat.service');
const { asyncHandler } = require('../../utils/asyncHandler');
const { ApiError } = require('../../utils/ApiError');

const readmitSchema = z.object({
  admissionNo: z.string().trim().min(1).max(20),
  seatNumber: z.number().int().min(1),
  shift: z.enum(['FIRST', 'SECOND', 'FULL']),
  admissionDate: z.iso.date(),
});

const readmit = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) throw new ApiError(400, 'Invalid id');
  let admission;
  try {
    await mongoose.connection.transaction(async (session) => {
      const old = await Admission.findOne({ _id: req.params.id, status: 'inactive' }).session(session);
      if (!old) throw new ApiError(404, 'Inactive student not found');

      const { seatNumber, shift: code } = req.body;
      const bookingId = new mongoose.Types.ObjectId();
      await reserveSlots({ number: seatNumber, shiftCode: code, gender: old.gender,
        studentName: old.studentName, bookingId, session });
      const shift = await Shift.findOne({ code }).session(session);

      const { user, studentName, fatherName, dob, gender, contact, address } = old;
      [admission] = await Admission.create([{
        user, studentName, fatherName, dob, gender, contact, address, bookingId, ...req.body,
        monthlyFee: gender === 'female' ? shift.priceGirls : shift.priceBoys,
      }], { session });
    });
  } catch (err) {
    if (err.code === 11000) throw new ApiError(409, 'Seat booked, admission no. used ya student pehle se active hai');
    throw err;
  }
  res.status(201).json({ admission });
});

module.exports = { readmit, readmitSchema };