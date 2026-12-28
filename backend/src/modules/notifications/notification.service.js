const { Notification } = require('./notification.model');
const { User } = require('../users/user.model');

// Notification fail ho to asli kaam (approve, request) fail nahi hona chahiye
async function notify(userId, type, message) {
  try {
    await Notification.create({ user: userId, type, message });
  } catch (err) {
    console.error('Notification failed:', err.message);
  }
}

async function notifyAdmins(type, message) {
  try {
    const admins = await User.find({ role: 'admin' }).select('_id');
    await Notification.insertMany(admins.map((a) => ({ user: a._id, type, message })));
  } catch (err) {
    console.error('Notification failed:', err.message);
  }
}

module.exports = { notify, notifyAdmins };
