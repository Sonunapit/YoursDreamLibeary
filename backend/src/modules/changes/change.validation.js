const { z } = require('zod');

const createChangeSchema = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('seat_shift'),
    seatNumber: z.number().int().min(1),
    shift: z.enum(['FIRST', 'SECOND', 'FULL']),
  }),
  z.object({ type: z.literal('name'), value: z.string().trim().min(2).max(60) }),
  z.object({ type: z.literal('phone'), value: z.string().regex(/^[6-9]\d{9}$/, 'Invalid mobile number') }),
  z.object({ type: z.literal('address'), value: z.string().trim().min(3).max(200) }),
  z.object({ type: z.literal('leave') }),
]);

const rejectSchema = z.object({ reason: z.string().trim().min(3).max(200) });

module.exports = { createChangeSchema, rejectSchema };
