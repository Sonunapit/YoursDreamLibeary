const mongoose = require('mongoose');

const shiftSchema = new mongoose.Schema(
  {
    code: { type: String, enum: ['FIRST', 'SECOND', 'FULL'], required: true, unique: true },
    name: { type: String, required: true },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true },
    halves: { type: [Number], required: true },
    priceBoys: { type: Number, required: true, min: 0 },
    priceGirls: { type: Number, required: true, min: 0 },
  },
  { timestamps: true }
);

module.exports = { Shift: mongoose.model('Shift', shiftSchema) };
