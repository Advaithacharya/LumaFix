const { Router } = require('express');
const multer = require('multer');
const { auth } = require('../middleware/auth');
const { getPresignedPutUrl, uploadToS3 } = require('../services/s3');

const router = Router();

// Configure multer for memory storage
const upload = multer({ storage: multer.memoryStorage() });

router.use(auth());

router.get('/presign', async (req, res) => {
  if (process.env.ENABLE_S3 !== 'true') return res.status(400).json({ error: 'S3 disabled' });
  const { filename, contentType } = req.query;
  if (!filename || !contentType) return res.status(400).json({ error: 'filename and contentType are required' });
  const url = await getPresignedPutUrl(filename, contentType);
  res.json({ url });
});

router.post('/profile-photo', upload.single('photo'), async (req, res) => {
  if (req.user.role !== 'it') return res.status(403).json({ error: 'Only IT personnel can upload profile photos' });
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  try {
    const url = await uploadToS3(req.file.buffer, req.file.originalname, req.file.mimetype);
    // Update user's profilePhoto
    const User = require('../models/User');
    await User.findByIdAndUpdate(req.user.id, { profilePhoto: url });
    res.json({ url });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Upload failed' });
  }
});

module.exports = router;
