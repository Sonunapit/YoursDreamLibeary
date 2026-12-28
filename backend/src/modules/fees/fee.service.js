const { Payment } = require('./payment.model');
const { Admission } = require('../admissions/admission.model');
const { notify } = require('../notifications/notification.service');
const { ApiError } = require('../../utils/ApiError');

// month 1 ki fee admission date par, month 2 ki ek mahine baad...
function dueDate(start, month) {
  const d = new Date(start);
  const day = d.getUTCDate();
  d.setUTCMonth(d.getUTCMonth() + month - 1, 1);
  const last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
  d.setUTCDate(Math.min(day, last));
  return d;
}

function summary(admission, payments) {
  const end = admission.leftAt || new Date();
  const paid = new Set(payments.map((p) => p.month));
  const due = [];
  for (let m = 1; dueDate(admission.admissionDate, m) <= end; m += 1) {
    if (!paid.has(m)) due.push(m);
  }
  let nextMonth = 1;
  while (paid.has(nextMonth)) nextMonth += 1;
  return {
    admission,
    payments,
    nextMonth,
    nextDate: dueDate(admission.admissionDate, nextMonth),
    dueMonths: due.length,
    dueAmount: due.length * admission.monthlyFee,
  };
}

async function accounts(filter) {
  const admissions = await Admission.find(filter).sort({ createdAt: -1 });
  const payments = await Payment.find({ admission: { $in: admissions.map((a) => a._id) } }).sort({ month: 1 });
  return admissions.map((a) => summary(a, payments.filter((p) => String(p.admission) === String(a._id))));
}

async function pay({ admissionId, month, mode, reference,paidOn  }) {

  const admission = await Admission.findById(admissionId);
  if (!admission) throw new ApiError(404, 'Admission not found');
  const [account] = await accounts({ _id: admission._id });
  if (month !== account.nextMonth) throw new ApiError(409, 'This month is already paid or not next in order');

  let payment;
  try {
    payment = await Payment.create({ admission: admission._id, month, mode, reference, paidOn, amount: admission.monthlyFee });
  } catch (err) {
    if (err.code === 11000) throw new ApiError(409, 'Fee already recorded');
    throw err;
  }
  await notify(admission.user, 'fee_paid', `Fee Rs ${payment.amount} received (${mode})`);
  return payment;
}

module.exports = { accounts, pay };
