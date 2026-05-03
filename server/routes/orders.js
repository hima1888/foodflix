import { Router } from 'express';
import Order from '../models/Order.js';
import { auth } from '../middleware/auth.js';

const router = Router();

// POST /api/orders
router.post('/', auth, async (req, res) => {
  try {
    const order = await Order.create({
      ...req.body,
      userId: req.user.id,
      timeline: [{ status: 'confirmed', label: 'Order confirmed', time: new Date() }],
      estimatedDelivery: new Date(Date.now() + 35 * 60000),
    });
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/orders (user's orders)
router.get('/', auth, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/orders/:id
router.get('/:id', auth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ error: 'Order not found' });
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH /api/orders/:id/status
router.patch('/:id/status', auth, async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      {
        status,
        $push: { timeline: { status, label: `Order ${status.replace(/_/g, ' ')}`, time: new Date() } },
      },
      { new: true }
    );
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
