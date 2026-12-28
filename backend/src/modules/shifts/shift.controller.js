const { asyncHandler } = require('../../utils/asyncHandler');
const shiftService = require('./shift.service');

const list = asyncHandler(async (req, res) => {
  res.json({ shifts: await shiftService.listShifts() });
});

const update = asyncHandler(async (req, res) => {
  res.json({ shift: await shiftService.updateShift(req.params.code, req.body) });
});

module.exports = { list, update };
