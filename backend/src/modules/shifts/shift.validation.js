const { z } = require('zod');

const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Use HH:MM format');
const price = z.number().int().min(0);

const updateShiftSchema = z
  .object({ name: z.string().trim().min(2), startTime: time, endTime: time, priceBoys: price, priceGirls: price })
  .partial()
  .strict();

module.exports = { updateShiftSchema };
