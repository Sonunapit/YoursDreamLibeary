const { asyncHandler } = require('../../utils/asyncHandler');
const { Admission } = require('../admissions/admission.model');
const { SeatRequest } = require('../requests/request.model');
const { ChangeRequest } = require('../changes/change.model');
const { Notification } = require('../notifications/notification.model');
const { getAvailability } = require('../seats/seat.service');

const pendingSeat = () => ({ status: 'pending', expiresAt: { $gt: new Date() } });

const student = asyncHandler(async (req, res) => {
  const user = req.user._id;
  const [admission, seatRequest, changes, unread] = await Promise.all([
    Admission.findOne({ user, status: 'active' }),
    SeatRequest.findOne({ user, ...pendingSeat() }),
    ChangeRequest.find({ user }).sort({ createdAt: -1 }).limit(5),
    Notification.countDocuments({ user, readAt: null }),
  ]);
  res.json({ profile: req.user, admission, seatRequest, changes, unread });
});

const admin = asyncHandler(async (req, res) => {
  const [{ summary }, active, seatRequests, changeRequests, unread] = await Promise.all([
    getAvailability(),
    Admission.find({ status: 'active' }).select('monthlyFee'),
    SeatRequest.countDocuments(pendingSeat()),
    ChangeRequest.countDocuments({ status: 'pending' }),
    Notification.countDocuments({ user: req.user._id, readAt: null }),
  ]);
  res.json({
    seats: summary,
    activeStudents: active.length,
    monthlyFeeTotal: active.reduce((sum, a) => sum + a.monthlyFee, 0),
    pending: { seatRequests, changeRequests },
    unread,
  });
});

module.exports = { student, admin };
