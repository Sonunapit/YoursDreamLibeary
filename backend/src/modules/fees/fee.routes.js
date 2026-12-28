const { Router } = require('express');
const { z } = require('zod');
const { requireAuth } = require('../../middlewares/auth');
const { requireRole } = require('../../middlewares/role');
const { validate } = require('../../middlewares/validate');
const c = require('./fee.controller');

const router = Router();
const admin = [requireAuth, requireRole('admin')];
const paySchema = z.object({
  admissionId: z.string().regex(/^[a-f0-9]{24}$/),
  month: z.number().int().min(1),
  mode: z.enum(['Cash', 'Online']),
  paidOn: z.iso.date().optional(),
  reference: z.string().trim().max(40).optional(),
});

router.get('/me', requireAuth, c.mine);
router.get('/', admin, c.list);
router.post('/', admin, validate(paySchema), c.pay);

module.exports = router;
