const express = require('express');
const Product = require('../models/Product');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Note: Cart is managed primarily on the client side via localStorage and React Context.
// These routes provide server-side validation for cart items.

// @route POST /api/cart/validate
// @desc  Validate cart items (check stock, prices)
router.post('/validate', protect, async (req, res) => {
  try {
    const { items } = req.body;

    if (!items || !Array.isArray(items)) {
      return res.status(400).json({ message: 'Invalid cart data' });
    }

    const validatedItems = [];
    const errors = [];

    for (const item of items) {
      const product = await Product.findById(item.productId);

      if (!product) {
        errors.push(`Product ${item.name || item.productId} not found`);
        continue;
      }

      if (product.stock < item.quantity) {
        errors.push(`Insufficient stock for ${product.name}. Available: ${product.stock}`);
        continue;
      }

      validatedItems.push({
        productId: product._id,
        name: product.name,
        image: product.image,
        price: product.price,
        quantity: item.quantity,
        stock: product.stock,
      });
    }

    res.json({ validatedItems, errors });
  } catch (error) {
    console.error('Cart validate error:', error.message);
    res.status(500).json({ message: 'Server error validating cart' });
  }
});

// @route POST /api/cart/check-stock
// @desc  Quick stock check for a single product
router.post('/check-stock', async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const product = await Product.findById(productId).select('stock name');

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json({
      available: product.stock >= quantity,
      stock: product.stock,
      name: product.name,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
