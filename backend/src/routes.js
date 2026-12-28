const { Router } = require('express');

const router = Router();

router.use('/auth', require('./modules/auth/auth.routes'));
router.use('/users', require('./modules/users/user.routes'));
router.use('/shifts', require('./modules/shifts/shift.routes'));
router.use('/seats', require('./modules/seats/seat.routes'));
router.use('/library-info', require('./modules/library/library.routes'));
router.use('/requests', require('./modules/requests/request.routes'));
router.use('/admissions', require('./modules/admissions/admission.routes'));
router.use('/changes', require('./modules/changes/change.routes'));
router.use('/notifications', require('./modules/notifications/notification.routes'));
router.use('/dashboard', require('./modules/dashboard/dashboard.routes'));
router.use('/fees', require('./modules/fees/fee.routes'));

module.exports = router;