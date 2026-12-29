import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { requireAuth } from '../middleware.js';
import { suggest } from '../services/ai.js';

const router = Router();

router.post('/suggest', requireAuth, rateLimit({ windowMs: 60 * 1000, limit: 10 }), async (req, res) => {
  const { title, mode } = req.body || {};
  if (typeof title !== 'string' || title.trim().length < 3 || title.length > 120) {
    return res.status(400).json({ message: 'Enter a title between 3 and 120 characters' });
  }
  if (!['description', 'steps'].includes(mode)) {
    return res.status(400).json({ message: 'Unknown suggestion type' });
  }
  res.json(await suggest(title.trim(), mode));
});

export default router;