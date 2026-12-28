const { asyncHandler } = require('../../utils/asyncHandler');
const service = require('./fee.service');

const mine = asyncHandler(async (req, res) => {
  res.json({ accounts: await service.accounts({ user: req.user._id }) });
});
const list = asyncHandler(async (req, res) => {
  res.json({ accounts: await service.accounts({ status: 'active' }) });
});
const pay = asyncHandler(async (req, res) => {
  res.status(201).json({ payment: await service.pay(req.body) });
});

module.exports = { mine, list, pay };
