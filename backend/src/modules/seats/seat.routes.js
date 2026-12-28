const { Router } = require('express');
const { requireAuth } = require('../../middlewares/auth');
const { requireRole } = require('../../middlewares/role');
const { validate } = require('../../middlewares/validate');
const seatController = require('./seat.controller');
const v = require('./seat.validation');
const { Seat } = require('./seat.model');
const { SeatSlot } = require('./seatSlot.model');

const router = Router();
const admin = [requireAuth, requireRole('admin')];

router.get('/availability', seatController.availability);
router.post('/', admin, validate(v.createSeatSchema), seatController.create);
router.patch('/:number', admin, validate(v.updateSeatSchema), seatController.update);
router.post('/:number/book', admin, validate(v.bookSeatSchema), seatController.book);
router.delete('/:number/book/:shift', admin, seatController.free);

// Seat delete: booked ya hold wali seat delete nahi hogi
router.delete('/:number', admin, async (req, res) => {
  const seat = await Seat.findOne({ number: Number(req.params.number) || 0 });
  if (!seat) return res.status(404).json({ message: 'Seat not found' });

  await SeatSlot.deleteMany({ seat: seat._id, holdExpiresAt: { $lte: new Date() } });
  if (await SeatSlot.exists({ seat: seat._id })) {
    return res.status(409).json({ message: 'Seat booked ya hold par hai, pehle free karo' });
  }

  await seat.deleteOne();
  res.json({ message: 'Seat deleted' });
});

module.exports = router;