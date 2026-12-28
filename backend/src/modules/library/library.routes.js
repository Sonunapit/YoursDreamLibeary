const { Router } = require('express');
const { library } = require('../../config/library');
const { asyncHandler } = require('../../utils/asyncHandler');
const { listShifts } = require('../shifts/shift.service');
const { getAvailability } = require('../seats/seat.service');

const router = Router();

router.get(
  '/',
  asyncHandler(async (req, res) => {
    const [shifts, { summary }] = await Promise.all([listShifts(), getAvailability()]);
    res.json({ library, shifts, summary });
  })
);

module.exports = router;
