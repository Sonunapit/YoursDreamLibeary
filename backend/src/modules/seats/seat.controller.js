const { asyncHandler } = require('../../utils/asyncHandler');
const seatService = require('./seat.service');

const availability = asyncHandler(async (req, res) => {
  res.json(await seatService.getAvailability());
});

const create = asyncHandler(async (req, res) => {
  res.status(201).json({ seat: await seatService.createSeat(req.body) });
});

const update = asyncHandler(async (req, res) => {
  res.json({ seat: await seatService.updateSeat(req.params.number, req.body) });
});

const book = asyncHandler(async (req, res) => {
  await seatService.bookSeat(req.params.number, req.body);
  res.status(201).json({ message: 'Seat booked' });
});

const free = asyncHandler(async (req, res) => {
  await seatService.freeSeat(req.params.number, req.params.shift);
  res.json({ message: 'Seat freed' });
});

module.exports = { availability, create, update, book, free };
