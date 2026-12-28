const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema(
  {
    admission: { type: mongoose.Schema.Types.ObjectId, ref: 'Admission', required: true },
    month: { type: Number, required: true, min: 1 },
    amount: { type: Number, required: true },
    mode: { type: String, enum: ['Cash', 'Online'], required: true },
    paidOn: { type: Date, default: Date.now },
    reference: String,
  },
  { timestamps: true }
);

// Ek mahine ki fee do baar entry nahi ho sakti
paymentSchema.index({ admission: 1, month: 1 }, { unique: true });

module.exports = { Payment: mongoose.model('Payment', paymentSchema) };
