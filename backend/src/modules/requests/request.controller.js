const { asyncHandler } = require('../../utils/asyncHandler');
const requestService = require('./request.service');

const create = asyncHandler(async (req, res) => {
  res.status(201).json({ request: await requestService.createRequest(req.user, req.body) });
});

const mine = asyncHandler(async (req, res) => {
  res.json({ requests: await requestService.myRequests(req.user) });
});

const list = asyncHandler(async (req, res) => {
  res.json({ requests: await requestService.listRequests(req.query.status) });
});

const cancel = asyncHandler(async (req, res) => {
  await requestService.cancelRequest(req.user, req.params.id);
  res.json({ message: 'Request cancelled' });
});

const reject = asyncHandler(async (req, res) => {
  await requestService.rejectRequest(req.params.id, req.body.reason);
  res.json({ message: 'Request rejected' });
});

module.exports = { create, mine, list, cancel, reject };
