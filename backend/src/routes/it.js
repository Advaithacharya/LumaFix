const { Router } = require('express');
const { auth, requireRole } = require('../middleware/auth');
const Report = require('../models/Report');
const User = require('../models/User');

const router = Router();
// List all reporter users for IT dashboard
router.get('/reporters', async (req, res) => {
  const reporters = await User.find({ role: 'reporter' }).select('-passwordHash');
  res.json(reporters);
});

router.use(auth());
router.use(requireRole('it'));

router.get('/reports', async (req, res) => {
  const reports = await Report.find({ itAssignedId: req.user.id });
  res.json(reports);
});

router.patch('/reports/:id/status', async (req, res) => {
  const { id } = req.params; const { status } = req.body;
  if (!['open','in_progress','resolved','closed'].includes(status)) return res.status(400).json({ error: 'Invalid status' });
  const report = await Report.findByIdAndUpdate(id, { status, $push: { history: { action: 'status', text: status, byUserId: req.user.id } } }, { new: true });
  const io = req.app.get('io'); io.emit('update_report', { id: report._id, status: report.status });
  res.json(report);
});

router.post('/contacts', async (req, res) => {
  // Manage own contact
  const { name, phone, profession } = req.body;
  const user = await User.findByIdAndUpdate(req.user.id, { name, phone, profession }, { new: true }).select('-passwordHash');
  res.json(user);
});

router.post('/ai/register-reporters', async (req, res) => {
  // Placeholder AI integration: accepts list of reporters; emails credentials
  const { reporters } = req.body; // [{name,email,phone}]
  if (!Array.isArray(reporters)) return res.status(400).json({ error: 'reporters must be an array' });
  const results = [];
  const bcrypt = require('bcrypt');
  const { sendCredentialEmail } = require('../services/email');
  for (const r of reporters) {
    let passToSet = r.password && typeof r.password === 'string' && r.password.length >= 6 ? r.password : (Math.random().toString(36).slice(-10) + 'A1');
    const passwordHash = await bcrypt.hash(passToSet, 10);
    const user = await User.create({ name: r.name, email: r.email, phone: r.phone, role: 'reporter', passwordHash });
    await sendCredentialEmail(r.email, passToSet);
    results.push({ id: user._id, email: r.email });
  }
  res.json({ created: results.length, results });
});

router.delete('/reporters/:id', async (req, res) => {
  const { id } = req.params;
  const user = await User.findById(id);
  if (!user || user.role !== 'reporter') return res.status(404).json({ error: 'Reporter not found' });
  await User.findByIdAndDelete(id);
  res.json({ message: 'Reporter deleted' });
});

module.exports = router;
