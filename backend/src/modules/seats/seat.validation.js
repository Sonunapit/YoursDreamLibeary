const { z } = require('zod');

const reservedFor = z.enum(['girls']).nullable();

const createSeatSchema = z.object({ number: z.number().int().min(1), reservedFor: reservedFor.optional() }).strict();

const updateSeatSchema = z.object({ reservedFor, isEnabled: z.boolean() }).partial().strict();

const bookSeatSchema = z.object({
  shift: z.enum(['FIRST', 'SECOND', 'FULL']),
  gender: z.enum(['male', 'female']),
  studentName: z.string().trim().max(60).optional(),
});

module.exports = { createSeatSchema, updateSeatSchema, bookSeatSchema };
