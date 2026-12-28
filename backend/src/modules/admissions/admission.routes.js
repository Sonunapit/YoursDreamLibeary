const { Router } = require('express');
const { requireAuth } = require('../../middlewares/auth');
const { requireRole } = require('../../middlewares/role');
const { validate } = require('../../middlewares/validate');
const c = require('./admission.controller');
const { approveSchema } = require('./admission.validation');
const { update, updateSchema } = require('./admission.update');
const { readmit, readmitSchema } = require('./admission.readmit');

const router = Router();
const admin = [requireAuth, requireRole('admin')];

router.get('/me', requireAuth, c.mine);
router.get('/', admin, c.list);
router.post('/approve/:requestId', admin, validate(approveSchema), c.approve);
router.patch('/:id/deactivate', admin, c.deactivate);
router.patch('/:id', admin, validate(updateSchema), update);
router.post('/:id/readmit', admin, validate(readmitSchema), readmit);


module.exports = router;
