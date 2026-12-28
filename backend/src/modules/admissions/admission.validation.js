const { z } = require('zod');

const approveSchema = z.object({
  admissionNo: z.string().trim().min(1).max(20),
  studentName: z.string().trim().min(2).max(60),
  fatherName: z.string().trim().min(2).max(60),
  dob: z.iso.date(),
  gender: z.enum(['male', 'female']),
  contact: z.string().trim().regex(/^[6-9]\d{9}$/),
  aadhaarLast4: z.string().regex(/^\d{4}$/).optional(),
  address: z.string().trim().min(3).max(200),
  seatNumber: z.number().int().min(1),
  shift: z.enum(['FIRST', 'SECOND', 'FULL']),
  monthlyFee: z.number().int().min(0).optional(),
  securityMoney: z.number().int().min(0).default(0),
  admissionDate: z.iso.date().optional(),
});

module.exports = { approveSchema };