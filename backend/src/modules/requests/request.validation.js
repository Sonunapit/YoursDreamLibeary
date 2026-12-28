const { z } = require('zod');

const createRequestSchema = z.object({
  seatNumber: z.number().int().min(1),
  shift: z.enum(['FIRST', 'SECOND', 'FULL']),
  gender: z.enum(['male', 'female']),
});

const rejectSchema = z.object({ reason: z.string().trim().min(3).max(200) });

module.exports = { createRequestSchema, rejectSchema };
