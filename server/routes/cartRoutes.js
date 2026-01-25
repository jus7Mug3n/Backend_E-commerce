const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');

router.get('/', cartController.viewCart);

router.post('/add', cartController.addToCart);

router.delete('/:cartItemId', cartController.removeFromCart);

router.put('/:cartItemId/quantity', cartController.updateQuantity);

module.exports = router;
