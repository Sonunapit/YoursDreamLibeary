const { asyncHandler } = require('../../utils/asyncHandler');
const { Notification } = require('./notification.model');

const list = asyncHandler(async (req, res) => {
  const [notifications, unread] = await Promise.all([
    Notification.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(50),
    Notification.countDocuments({ user: req.user._id, readAt: null }),
  ]);
  res.json({ unread, notifications });
});

const readAll = asyncHandler(async (req, res) => {
  await Notification.updateMany({ user: req.user._id, readAt: null }, { readAt: new Date() });
  res.json({ message: 'All marked as read' });
});

module.exports = { list, readAll };
