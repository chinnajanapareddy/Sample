const router = require('express').Router();
const auth = require('../middleware/authMiddleware');
const { aiClient } = require('../services/aiClient');

router.post('/chat', auth(['student', 'faculty', 'admin']), async (req, res) => {
  const { data } = await aiClient.post('/chat', req.body);
  res.json(data);
});

router.post('/ocr', auth(['faculty', 'admin']), async (req, res) => {
  const { data } = await aiClient.post('/ocr', req.body);
  res.json(data);
});

module.exports = router;
