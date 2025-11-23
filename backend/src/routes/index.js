const { Router } = require('express');
const { authLimiter } = require('../middleware/rateLimit');
const authRoutes = require('./auth');
const adminRoutes = require('./admin');
const itRoutes = require('./it');
const reporterRoutes = require('./reporter');
const notificationsRoutes = require('./notifications');
const uploadsRoutes = require('./uploads');
const aiRoutes = require('./ai');

const router = Router();

router.use('/auth', authLimiter, authRoutes);
router.use('/admin', adminRoutes);
router.use('/it', itRoutes);
router.use('/reports', reporterRoutes);
router.use('/notifications', notificationsRoutes);
router.use('/uploads', uploadsRoutes);
router.use('/ai', aiRoutes);

module.exports = router;
