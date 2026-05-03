import { Router } from 'express';
import { adminAuth } from '../middleware/auth.js';
import Food from '../models/Food.js';
import Order from '../models/Order.js';
import User from '../models/User.js';

const router = Router();

// GET /api/admin/stats
router.get('/stats', adminAuth, async (req, res) => {
  try {
    const [totalUsers, totalOrders, totalFoods] = await Promise.all([
      User.countDocuments(),
      Order.countDocuments(),
      Food.countDocuments(),
    ]);
    const revenue = await Order.aggregate([{ $group: { _id: null, total: { $sum: '$total' } } }]);
    res.json({ totalUsers, totalOrders, totalFoods, totalRevenue: revenue[0]?.total || 0 });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/admin/orders
router.get('/orders', adminAuth, async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 }).limit(50).populate('userId', 'name email');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
