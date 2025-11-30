const { Router } = require('express');
const { auth } = require('../middleware/auth');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Report = require('../models/Report');
const User = require('../models/User');
const Notification = require('../models/Notification');

const router = Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.resolve(__dirname, '../../uploads');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const name = `${Date.now()}-${Math.round(Math.random()*1e9)}${ext}`;
    cb(null, name);
  },
});
const upload = multer({ storage });

// Get all IT personnel (for reporter to choose from)
router.get('/it-personnel', auth(), async (req, res) => {
  try {
    const itUsers = await User.find({ role: 'it', active: true }).select('-passwordHash');
    res.json(itUsers);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch IT personnel' });
  }
});

// Reporter submits report with images and assigns to IT
router.post('/', auth(), upload.array('photos', 5), async (req, res) => {
  const { building, department, room, pcNo, description, priority, itAssignedId } = req.body;
  
  // Validate IT assignment
  if (!itAssignedId) {
    return res.status(400).json({ error: 'Please select an IT personnel to assign this report' });
  }
  
  const itUser = await User.findOne({ _id: itAssignedId, role: 'it', active: true });
  if (!itUser) {
    return res.status(400).json({ error: 'Invalid IT personnel selected' });
  }
  
  const photos = (req.files || []).map(f => `/uploads/${path.basename(f.path)}`);
  const report = await Report.create({
    reporterId: req.user.id,
    itAssignedId,
    building, department, room, pcNo, description, photos,
    priority,
    status: 'in_progress',
    history: [
      { byUserId: req.user.id, action: 'create', text: description },
      { byUserId: req.user.id, action: 'assign', text: `Assigned to ${itUser.name}` }
    ],
  });
  
  // Create notification for assigned IT
  await Notification.create({
    userId: itAssignedId,
    reportId: report._id,
    type: 'new_assignment',
  });

  // Send Twilio call alert to IT
  if (itUser.phone) {
    const { makeCall } = require('../services/twilio');
    try {
      console.log(`Initiating Twilio call to IT ${itUser.name} at ${itUser.phone} for new report ${report._id}`);
      const call = await makeCall(itUser.phone, `${process.env.BACKEND_URL || 'http://localhost:4000'}/twilio-alert`);
      console.log(`Twilio call initiated with SID: ${call.sid}`);
    } catch (e) {
      console.error('Twilio call failed (this is normal for trial accounts with unverified numbers):', e.message);
      // Don't crash the server - just log the error
    }
  }

  const io = req.app.get('io');
  io.emit('new_report', { id: report._id, itAssignedId });
  io.emit('it_assignment', { reportId: report._id, itUserId: itAssignedId });

  res.status(201).json(report);
});

router.get('/:id', auth(), async (req, res) => {
  const report = await Report.findById(req.params.id).populate('itAssignedId', 'name profilePhoto');
  if (!report) return res.status(404).json({ error: 'Not found' });
  if (req.user.role === 'reporter' && String(report.reporterId) !== req.user.id) return res.status(403).json({ error: 'Forbidden' });
  res.json(report);
});

router.get('/', auth(), async (req, res) => {
  if (req.user.role === 'reporter') {
    const reports = await Report.find({ reporterId: req.user.id });
    return res.json(reports);
  }
  const reports = await Report.find();
  res.json(reports);
});

router.post('/:id/resolve', auth(), async (req, res) => {
  const report = await Report.findById(req.params.id);
  if (!report) return res.status(404).json({ error: 'Not found' });
  if (String(report.reporterId) !== req.user.id) return res.status(403).json({ error: 'Forbidden' });
  report.status = 'resolved';
  report.history.push({ byUserId: req.user.id, action: 'resolve', text: 'Reporter resolved' });
  await report.save();
  const io = req.app.get('io'); io.emit('update_report', { id: report._id, status: report.status });
  res.json(report);
});

router.post('/:id/call-it', auth(), async (req, res) => {
  const report = await Report.findById(req.params.id).populate('itAssignedId', 'phone');
  if (!report) return res.status(404).json({ error: 'Not found' });
  if (String(report.reporterId) !== req.user.id) return res.status(403).json({ error: 'Forbidden' });
  if (!report.itAssignedId || !report.itAssignedId.phone) return res.status(400).json({ error: 'IT personnel not assigned or no phone number' });

  const { makeCall } = require('../services/twilio');
  try {
    const result = await makeCall(report.itAssignedId.phone, `${process.env.BACKEND_URL || 'http://localhost:4000'}/twilio-alert`);
    console.log(`✅ Manual Twilio call successfully initiated with SID: ${result.sid}`);
    res.json({ sid: result.sid });
  } catch (e) {
    console.error('❌ Manual Twilio call failed:', e.message);
    res.status(500).json({ error: 'Call failed - check Twilio configuration and phone number verification' });
  }
});

module.exports = router;
