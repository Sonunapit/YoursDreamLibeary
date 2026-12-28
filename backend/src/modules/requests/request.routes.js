const { Router } = require('express');
const { requireAuth } = require('../../middlewares/auth');
const { requireRole } = require('../../middlewares/role');
const { validate } = require('../../middlewares/validate');
const c = require('./request.controller');
const v = require('./request.validation');

const router = Router();
const student = [requireAuth, requireRole('student')];
const admin = [requireAuth, requireRole('admin')];

router.post('/', student, validate(v.createRequestSchema), c.create);
router.get('/me', student, c.mine);
router.delete('/:id', student, c.cancel);
router.get('/', admin, c.list);
router.patch('/:id/reject', admin, validate(v.rejectSchema), c.reject);

module.exports = router;
