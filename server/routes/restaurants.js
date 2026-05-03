import { Router } from 'express';
import Restaurant from '../models/Restaurant.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const restaurants = await Restaurant.find({ isOpen: true }).sort({ rating: -1 });
    res.json(restaurants);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);
    if (!restaurant) return res.status(404).json({ error: 'Restaurant not found' });
    res.json(restaurant);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
