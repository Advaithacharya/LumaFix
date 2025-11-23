const { Router } = require('express');
const axios = require('axios');

const router = Router();

router.post('/triage', async (req, res) => {
  const { description } = req.body;
  try {
    if (process.env.OPENAI_API_KEY) {
      // TODO: Replace with real OpenAI call as needed
      const suggestion = description?.length > 100 ? 'high' : 'medium';
      return res.json({ prioritySuggestion: suggestion, tags: ['ai', 'triage'] });
    }
    // Fallback simple logic
    const d = (description || '').toLowerCase();
    const suggestion = d.includes('network') || d.includes('wifi') ? 'high' : d.includes('printer') ? 'low' : 'medium';
    return res.json({ prioritySuggestion: suggestion, tags: [] });
  } catch (e) {
    return res.status(500).json({ error: 'AI service failed' });
  }
});

module.exports = router;
