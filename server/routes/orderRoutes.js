const express = require('express');
const router = express.Router();
const orderController = require('../controllers/OrderController');
const { isAdmin } = require('../middleware/auth');

router.post('/checkout', orderController.checkout);
router.get('/history', orderController.getOrderHistory);
router.delete('/:orderId/cancel', orderController.cancelOrder);

// Admin-only routes
router.patch('/:orderId/update-status', isAdmin, orderController.updateOrderStatus);
router.patch('/:orderId/update-payment', isAdmin, orderController.updatePaymentStatus);

module.exports = router;