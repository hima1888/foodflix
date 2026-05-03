import { Router } from 'express';
import Food from '../models/Food.js';
import { auth } from '../middleware/auth.js';

const router = Router();

// GET /api/foods
router.get('/', async (req, res) => {
  try {
    const { category, search, sort, limit = 50 } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (search) filter.$text = { $search: search };

    let query = Food.find(filter).limit(parseInt(limit));
    if (sort === 'rating') query = query.sort({ rating: -1 });
    else if (sort === 'price_asc') query = query.sort({ price: 1 });
    else if (sort === 'price_desc') query = query.sort({ price: -1 });
    else query = query.sort({ createdAt: -1 });

    const foods = await query;
    res.json(foods);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/foods/:id
router.get('/:id', async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);
    if (!food) return res.status(404).json({ error: 'Food not found' });
    res.json(food);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/foods (admin)
router.post('/', auth, async (req, res) => {
  try {
    const food = await Food.create(req.body);
    res.status(201).json(food);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/foods/:id (admin)
router.put('/:id', auth, async (req, res) => {
  try {
    const food = await Food.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(food);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/foods/:id (admin)
router.delete('/:id', auth, async (req, res) => {
  try {
    await Food.findByIdAndDelete(req.params.id);
    res.json({ message: 'Food deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
