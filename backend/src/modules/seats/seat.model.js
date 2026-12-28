const mongoose = require('mongoose');

const seatSchema = new mongoose.Schema(
  {
    number: { type: Number, required: true, unique: true, min: 1 },
    reservedFor: { type: String, enum: ['girls', null], default: null },
    isEnabled: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = { Seat: mongoose.model('Seat', seatSchema) };
