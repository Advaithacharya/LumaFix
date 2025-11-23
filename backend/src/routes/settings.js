const { Router } = require('express');
const { auth, requireRole } = require('../middleware/auth');
const Report = require('../models/Report');

const router = Router();

router.use(auth());
router.use(requireRole('admin', 'it', 'reporter'));

router.get('/', async (req, res) => {
  res.json({ ok: true });
});

module.exports = router;
