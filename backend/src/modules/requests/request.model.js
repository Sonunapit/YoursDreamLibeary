const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    seatNumber: { type: Number, required: true },
    shift: { type: String, enum: ['FIRST', 'SECOND', 'FULL'], required: true },
    gender: { type: String, enum: ['male', 'female'], required: true },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected', 'cancelled', 'expired'],
      default: 'pending',
    },
    expiresAt: { type: Date, required: true },
    adminNote: String,
  },
  { timestamps: true }
);

// Ek user ki ek hi pending request
requestSchema.index({ user: 1 }, { unique: true, partialFilterExpression: { status: 'pending' } });

module.exports = { SeatRequest: mongoose.model('SeatRequest', requestSchema) };
