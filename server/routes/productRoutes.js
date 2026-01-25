const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { isAdmin } = require('../middleware/auth');

router.get('/', productController.getAllProducts);

router.get('/:slug', productController.getProduct);

// Admin routes
router.post('/', isAdmin, productController.createProduct);

router.put('/:id', isAdmin, productController.updateProduct);

router.delete('/:id', isAdmin, productController.deleteProduct);

module.exports = router;
