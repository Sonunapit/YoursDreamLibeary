const mongoose = require('mongoose');

const admissionSchema = new mongoose.Schema(
  {
    admissionNo: { type: String, required: true, unique: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    bookingId: { type: mongoose.Schema.Types.ObjectId, required: true },
    studentName: { type: String, required: true },
    fatherName: { type: String, required: true },
    dob: { type: Date, required: true },
    gender: { type: String, enum: ['male', 'female'], required: true },
    contact: { type: String, required: true },
    aadhaarLast4: { type: String, match: /^\d{4}$/ },
    address: { type: String, required: true },
    seatNumber: { type: Number, required: true },
    shift: { type: String, required: true },
    monthlyFee: { type: Number, required: true },
    securityMoney: { type: Number, default: 0 },
    admissionDate: { type: Date, required: true },
    status: { type: String, enum: ['active', 'inactive'], default: 'active' },
    leftAt: Date,
  },
  { timestamps: true }
);

admissionSchema.index({ user: 1 }, { unique: true, partialFilterExpression: { status: 'active' } });

module.exports = { Admission: mongoose.model('Admission', admissionSchema) };