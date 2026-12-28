const { Router } = require('express');
const { requireAuth } = require('../../middlewares/auth');
const c = require('./notification.controller');

const router = Router();

router.get('/', requireAuth, c.list);
router.patch('/read-all', requireAuth, c.readAll);

module.exports = router;
