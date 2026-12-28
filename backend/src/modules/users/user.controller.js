const { asyncHandler } = require('../../utils/asyncHandler.js');
const userService = require('./user.service.js');

const list = asyncHandler(async (req, res) => {
  res.json({ users: await userService.listUsers() });
});

module.exports = { list };
