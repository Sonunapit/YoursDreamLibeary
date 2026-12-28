const { Router } = require('express');
const { rateLimit } = require('express-rate-limit');
const bcrypt = require('bcryptjs'); // bcrypt use karte hain to 'bcrypt' likhein
const { z } = require('zod');
const { requireAuth } = require('../../middlewares/auth.js');
const { validate } = require('../../middlewares/validate.js');
const authController = require('./auth.controller.js');
const { loginSchema, registerSchema } = require('./auth.validation.js');

const router = Router();
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20 });

const photoSchema = z.object({
  photo: z.string().max(90000).regex(/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/),
});
const passwordSchema = z.object({
  oldPassword: z.string().min(1),
  newPassword: z.string().min(8).max(72),
});

router.post('/register', limiter, validate(registerSchema), authController.register);
router.post('/login', limiter, validate(loginSchema), authController.login);
router.post('/logout', authController.logout);
router.get('/me', requireAuth, authController.me);

router.patch('/change-password', limiter, requireAuth, validate(passwordSchema), async (req, res, next) => {
  try {
    const { oldPassword, newPassword } = req.body;
    const user = await req.user.constructor
      .findById(req.user._id)
      .select('+password +passwordHash');
    const field = user.passwordHash ? 'passwordHash' : 'password';

    if (!(await bcrypt.compare(oldPassword, user[field]))) {
      return res.status(400).json({ message: 'Purana password galat hai' });
    }

    user[field] = await bcrypt.hash(newPassword, 12);
    await user.save();
    res.json({ message: 'Password badal gaya' });
  } catch (err) {
    next(err);
  }
});

router.patch('/me/photo', requireAuth, validate(photoSchema), async (req, res, next) => {
  try {
    req.user.photoUrl = req.body.photo;
    await req.user.save();
    res.json({ user: req.user });
  } catch (err) {
    next(err);
  }
});

module.exports = router;