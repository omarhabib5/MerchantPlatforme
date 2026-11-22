const express = require('express');
const Product = require('../Model/Product');
const authMiddleware = require('../Middlware/Auth');

const router = express.Router();
router.use(authMiddleware);

// GET /api/products
router.get('/', async (req, res) => {
  const products = await Product.find({ merchantId: req.merchantId }).sort({ createdAt: -1 });
  res.json(products);
});

// GET /api/products/:id
router.get('/:id', async (req, res) => {
  const product = await Product.findOne({ _id: req.params.id, merchantId: req.merchantId });
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
});

// POST /api/products
router.post('/', async (req, res) => {
  try {
    const product = await Product.create({ ...req.body, merchantId: req.merchantId });
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ error: 'Invalid product data', details: err.message });
  }
});

// PUT /api/products/:id
router.put('/:id', async (req, res) => {
  const { merchantId, ...changes } = req.body;
  const product = await Product.findOneAndUpdate(
    { _id: req.params.id, merchantId: req.merchantId },
    changes,
    { new: true, runValidators: true }
  );
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
});

// DELETE /api/products/:id
router.delete('/:id', async (req, res) => {
  const product = await Product.findOneAndDelete({ _id: req.params.id, merchantId: req.merchantId });
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json({ message: 'Product deleted' });
});

module.exports = router;
