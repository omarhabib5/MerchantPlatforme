const express = require('express');
const Order = require('../Model/Order');
const authMiddleware = require('../Middlware/Auth');

const router = express.Router();
router.use(authMiddleware);

// GET /api/delivery/tracked
router.get('/tracked', async (req, res) => {
  try {
    const orders = await Order.find({
      merchantId: req.merchantId,
      status: { $in: ['shipped', 'delivered', 'rejected'] },
    })
      .populate('productId')
      .sort({ updatedAt: -1 });

    const grouped = orders.reduce((acc, order) => {
      const company = order.deliveryCompany?.trim() || 'No delivery company';
      if (!acc[company]) acc[company] = [];
      acc[company].push(order);
      return acc;
    }, {});

    res.json(grouped);
  } catch (err) {
    res.status(500).json({ error: 'Could not load tracked orders', details: err.message });
  }
});

// PATCH /api/delivery/:id
router.patch('/:id', async (req, res) => {
  try {
    const allowed = ['deliveryCompany', 'trackingId', 'status'];
    const changes = Object.fromEntries(
      Object.entries(req.body || {}).filter(([key]) => allowed.includes(key))
    );

    const order = await Order.findOneAndUpdate(
      { _id: req.params.id, merchantId: req.merchantId },
      changes,
      { new: true, runValidators: true }
    );

    if (!order) return res.status(404).json({ error: 'Order not found' });
    res.json(order);
  } catch (err) {
    res.status(400).json({ error: 'Could not update delivery', details: err.message });
  }
});

module.exports = router;
