const { Router } = require('express');
const { auth, requireRole } = require('../middleware/auth');
const User = require('../models/User');
const Report = require('../models/Report');
const { sendCredentialEmail } = require('../services/email');

const router = Router();

router.use(auth());
router.use(requireRole('admin'));

router.get('/users', async (req, res) => {
  const users = await User.find().select('-passwordHash');
  res.json(users);
});

router.post('/users', async (req, res) => {
  const { name, email, phone, profession, zone, password } = req.body;
  const bcrypt = require('bcrypt');
  let passToSet = password && typeof password === 'string' && password.length >= 6 ? password : (Math.random().toString(36).slice(-10) + 'A1');
  const passwordHash = await bcrypt.hash(passToSet, 10);
  const user = await User.create({ name, email, phone, profession, zone, role: 'it', passwordHash });
  await sendCredentialEmail(email, passToSet);
  res.status(201).json({ id: user._id });
});

router.patch('/users/:id', async (req, res) => {
  const { id } = req.params;
  const update = req.body;
  delete update.passwordHash;
  const user = await User.findByIdAndUpdate(id, update, { new: true }).select('-passwordHash');
  res.json(user);
});

router.delete('/users/:id', async (req, res) => {
  const { id } = req.params;
  await User.findByIdAndDelete(id);
  res.json({ ok: true });
});

router.get('/reports', async (req, res) => {
  const reports = await Report.find().populate('reporterId itAssignedId', 'name email role');
  res.json(reports);
});

// DEPRECATED: Assignment is now done by reporter during report creation
// Keeping this endpoint for backward compatibility but it should not be used
router.patch('/reports/:id/assign', async (req, res) => {
  res.status(403).json({ error: 'Assignment is now handled by reporters during report creation' });
});

router.get('/stats', async (req, res) => {
  const total = await Report.countDocuments();
  const open = await Report.countDocuments({ status: 'open' });
  const inProgress = await Report.countDocuments({ status: 'in_progress' });
  const resolved = await Report.countDocuments({ status: 'resolved' });
  const closed = await Report.countDocuments({ status: 'closed' });
  res.json({ total, open, inProgress, resolved, closed });
});

module.exports = router;
