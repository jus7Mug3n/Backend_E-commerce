const Product = require('../models/Product');
const CartItem = require('../models/CartItem');

exports.viewCart = async (req, res, next) => {
    try {
        const userId = req.session?.userId;
        if (!userId) return res.status(401).send('Authentication required');
        
        const items = await CartItem.find({user: userId}).populate('product');
        const total = items.reduce((sum, item) => sum + item.quantity * item.product.price, 0);
        res.render('cart/view', { title: 'Your Cart', items, total });
    } catch (error) {
        next(error);
    }
};

exports.addToCart = async (req, res, next) => {
    try {
        const userId = req.session?.userId;
        if (!userId) return res.status(401).send('Authentication required');
        
        const { productId, quantity } = req.body;
        const qty = parseInt(quantity);
        
        if (qty < 1) return res.status(400).send('Invalid quantity');
        
        const product = await Product.findById(productId);
        if (!product || product.stock < qty) {
            return res.status(400).send('Product not available in requested quantity');
        }
        
        let cartItem = await CartItem.findOne({user: userId, product: productId});
        if (cartItem) {
            cartItem.quantity += qty;
            await cartItem.save();
        } else {
            cartItem = await CartItem.create({user: userId, product: productId, quantity: qty});
        }
        
        res.json({success: true, message: 'Added to cart', item: cartItem});
    } catch (error) {
        next(error);
    }
};

exports.removeFromCart = async (req, res, next) => {
    try {
        const userId = req.session?.userId;
        if (!userId) return res.status(401).send('Authentication required');
        
        const { cartItemId } = req.params;
        await CartItem.findOneAndDelete({_id: cartItemId, user: userId});
        res.json({success: true, message: 'Removed from cart'});
    } catch (error) {
        next(error);
    }
};

exports.updateQuantity = async (req, res, next) => {
    try {
        const userId = req.session?.userId;
        if (!userId) return res.status(401).send('Authentication required');
        
        const { cartItemId } = req.params;
        const { quantity } = req.body;
        const qty = parseInt(quantity);
        
        if (qty < 1) return res.status(400).send('Invalid quantity');
        
        const cartItem = await CartItem.findOne({_id: cartItemId, user: userId});
        if (!cartItem) return res.status(404).send('Cart item not found');
        
        const product = await Product.findById(cartItem.product);
        if (product.stock < qty) {
            return res.status(400).send('Insufficient stock');
        }
        
        cartItem.quantity = qty;
        await cartItem.save();
        res.json({success: true, message: 'Quantity updated', item: cartItem});
    } catch (error) {
        next(error);
    }
};