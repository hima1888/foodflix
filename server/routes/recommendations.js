import { Router } from 'express';
import { getRecommendations } from '../services/recommendationEngine.js';
import { auth } from '../middleware/auth.js';

const router = Router();

// GET /api/recommendations
router.get('/', async (req, res) => {
  try {
    const userId = req.headers.authorization ? null : null; // Extract from token if available
    const recommendations = await getRecommendations(userId);
    res.json(recommendations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/recommendations/track (track user interactions)
router.post('/track', auth, async (req, res) => {
  try {
    const { foodId, category, action } = req.body; // action: 'click', 'cart', 'order', 'favorite'
    // In production: save to user's clickHistory in DB
    res.json({ message: 'Interaction tracked' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
