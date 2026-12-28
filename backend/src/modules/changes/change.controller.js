const { asyncHandler } = require('../../utils/asyncHandler');
const service = require('./change.service');

const create = asyncHandler(async (req, res) => {
  res.status(201).json({ change: await service.create(req.user, req.body) });
});
const mine = asyncHandler(async (req, res) => {
  res.json({ changes: await service.mine(req.user) });
});
const list = asyncHandler(async (req, res) => {
  res.json({ changes: await service.list(req.query.status) });
});
const approve = asyncHandler(async (req, res) => {
  res.json({ change: await service.approve(req.params.id) });
});
const reject = asyncHandler(async (req, res) => {
  res.json({ change: await service.reject(req.params.id, req.body.reason) });
});

module.exports = { create, mine, list, approve, reject };
