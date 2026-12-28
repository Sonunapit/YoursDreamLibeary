const { Router } = require('express');
const { requireAuth } = require('../../middlewares/auth');
const { requireRole } = require('../../middlewares/role');
const c = require('./dashboard.controller');

const router = Router();

router.get('/student', requireAuth, requireRole('student'), c.student);
router.get('/admin', requireAuth, requireRole('admin'), c.admin);

module.exports = router;
