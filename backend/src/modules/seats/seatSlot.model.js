const mongoose = require('mongoose');

// Ek half = ek document. Full shift = do documents, same bookingId.
const seatSlotSchema = new mongoose.Schema(
  {
    bookingId: { type: mongoose.Schema.Types.ObjectId, required: true },
    seat: { type: mongoose.Schema.Types.ObjectId, ref: 'Seat', required: true },
    half: { type: Number, enum: [1, 2], required: true },
    gender: { type: String, enum: ['male', 'female'], required: true },
    studentName: { type: String, trim: true },
    holdExpiresAt: Date, // sirf hold me; approve hone par hata dete hain
  },
  { timestamps: true }
);

seatSlotSchema.index({ seat: 1, half: 1 }, { unique: true });
// Expired hold MongoDB khud delete karta hai
seatSlotSchema.index({ holdExpiresAt: 1 }, { expireAfterSeconds: 0 });

module.exports = { SeatSlot: mongoose.model('SeatSlot', seatSlotSchema) };
