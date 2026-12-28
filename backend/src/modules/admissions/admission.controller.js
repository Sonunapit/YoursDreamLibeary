const { asyncHandler } = require('../../utils/asyncHandler');
const admissionService = require('./admission.service');

const approve = asyncHandler(async (req, res) => {
  const admission = await admissionService.approve(req.params.requestId, req.body);
  res.status(201).json({ admission });
});

const list = asyncHandler(async (req, res) => {
  res.json({ admissions: await admissionService.list(req.query.status) });
});

const mine = asyncHandler(async (req, res) => {
  res.json({ admissions: await admissionService.mine(req.user) });
});

const deactivate = asyncHandler(async (req, res) => {
  await admissionService.deactivate(req.params.id);
  res.json({ message: 'Student inactive, seat free' });
});

module.exports = { approve, list, mine, deactivate };
