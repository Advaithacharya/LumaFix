const { Router } = require('express');
const { auth } = require('../middleware/auth');
const Notification = require('../models/Notification');

const router = Router();

router.use(auth());

router.post('/ack', async (req, res) => {
  const { id } = req.body;
  if (!id) return res.status(400).json({ error: 'id required' });
  await Notification.findByIdAndUpdate(id, { delivered: true });
  res.json({ ok: true });
});

module.exports = router;
