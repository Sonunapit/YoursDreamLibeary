const mongoose = require('mongoose');

const changeSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, enum: ['seat_shift', 'name', 'phone', 'address', 'leave'], required: true },
    seatNumber: Number,
    shift: String,
    value: String,
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    adminNote: String,
  },
  { timestamps: true }
);

changeSchema.index({ user: 1, type: 1 }, { unique: true, partialFilterExpression: { status: 'pending' } });

module.exports = { ChangeRequest: mongoose.model('ChangeRequest', changeSchema) };
