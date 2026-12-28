const { Router } = require('express');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const mongoose = require('mongoose');
const { requireAuth } = require('../../middlewares/auth');
const { requireRole } = require('../../middlewares/role');
const { User } = require('./user.model');
const userController = require('./user.controller');

const router = Router();
const admin = [requireAuth, requireRole('admin')];

router.get('/', admin, userController.list);

router.patch('/:id/reset-password', admin, async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid id' });
  }

  const chars = 'abcdefghjkmnpqrstuvwxyz23456789';
const tempPassword = Array.from({ length: 8 }, () => chars[crypto.randomInt(chars.length)]).join('');
  const user = await User.findOneAndUpdate(
    { _id: req.params.id, role: 'student' },
    { passwordHash: await bcrypt.hash(tempPassword, 12), passwordChangedAt: new Date() }
  );
  if (!user) return res.status(404).json({ message: 'Student not found' });

  res.json({ tempPassword });
});

module.exports = router;