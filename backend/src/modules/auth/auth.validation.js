const { z } = require('zod');

const phone = z.string().trim().regex(/^[6-9]\d{9}$/, 'Enter a valid 10 digit mobile number');

const registerSchema = z.object({
  name: z.string().trim().min(2).max(60),
  phone,
  password: z.string().min(8).max(72),
});

const loginSchema = z.object({
  phone,
  password: z.string().min(1).max(72),
});

module.exports = { registerSchema, loginSchema };
