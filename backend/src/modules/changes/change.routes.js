const { Router } = require('express');
const { requireAuth } = require('../../middlewares/auth');
const { requireRole } = require('../../middlewares/role');
const { validate } = require('../../middlewares/validate');
const c = require('./change.controller');
const v = require('./change.validation');

const router = Router();
const student = [requireAuth, requireRole('student')];
const admin = [requireAuth, requireRole('admin')];

router.post('/', student, validate(v.createChangeSchema), c.create);
router.get('/me', student, c.mine);
router.get('/', admin, c.list);
router.patch('/:id/approve', admin, c.approve);
router.patch('/:id/reject', admin, validate(v.rejectSchema), c.reject);

module.exports = router;
