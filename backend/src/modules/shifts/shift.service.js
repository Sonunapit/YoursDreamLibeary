const { Shift } = require('./shift.model');
const { ApiError } = require('../../utils/ApiError');

const listShifts = () => Shift.find().sort({ startTime: 1 });

async function updateShift(code, data) {
  const shift = await Shift.findOneAndUpdate({ code }, data, { returnDocument: 'after', runValidators: true });
  if (!shift) throw new ApiError(404, 'Shift not found');
  return shift;
}

module.exports = { listShifts, updateShift };
