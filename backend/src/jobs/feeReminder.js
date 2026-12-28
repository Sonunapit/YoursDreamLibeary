const { Admission } = require('../modules/admissions/admission.model');
const { Notification } = require('../modules/notifications/notification.model');
const { User } = require('../modules/users/user.model');

function nextFeeDate(start, today) {
  const day = start.getUTCDate();
  for (let m = 1; ; m += 1) {
    const last = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + m + 1, 0)).getUTCDate();
    const date = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + m, Math.min(day, last)));
    if (date >= today) return date;
  }
}

async function sendFeeReminders() {
  const today = new Date(new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' }));
  const admins = await User.find({ role: 'admin' }).select('_id');

  for (const a of await Admission.find({ status: 'active' })) {
    const date = nextFeeDate(a.admissionDate, today);
    const daysLeft = Math.round((date - today) / 86400000);
    if (daysLeft > 3) continue;

    const type = daysLeft === 0 ? 'fee_due' : 'fee_soon';
    const text = `fee Rs ${a.monthlyFee}, date ${date.toLocaleDateString('en-IN', { timeZone: 'UTC' })}`;
    const targets = [
      { user: a.user, message: `Aapki ${text}` },
      ...admins.map((x) => ({ user: x._id, message: `${a.studentName} ki ${text}` })),
    ];

    for (const t of targets) {
      const key = `${type}:${a._id}:${date.getTime()}:${t.user}`;
      await Notification.updateOne({ key }, { $setOnInsert: { ...t, type, key } }, { upsert: true });
    }
  }
}

function startFeeReminders() {
  const run = () => sendFeeReminders().catch((err) => console.error('Fee reminder failed:', err.message));
  run();
  setInterval(run, 6 * 60 * 60 * 1000);
}

module.exports = { startFeeReminders };