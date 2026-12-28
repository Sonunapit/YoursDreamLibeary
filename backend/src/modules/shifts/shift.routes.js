const { Router } = require('express');
const { requireAuth } = require('../../middlewares/auth');
const { requireRole } = require('../../middlewares/role');
const { validate } = require('../../middlewares/validate');
const shiftController = require('./shift.controller');
const { updateShiftSchema } = require('./shift.validation');

const router = Router();

router.get('/', shiftController.list);
router.patch('/:code', requireAuth, requireRole('admin'), validate(updateShiftSchema), shiftController.update);

module.exports = router;
