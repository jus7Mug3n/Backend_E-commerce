const Order = require("../models/Orders");
const CartItem = require("../models/CartItem");
const Product = require ("../models/Product");

// Check for UserID
const getUserId = (req, res) => {
    const userId = req.session?.userId;
    if (!userId) res.status(401).send('Authentication Required!');
    return userId;
};

// ==========================================
// USER / CUSTOMER ACTIONS
// ==========================================

exports.checkout = async (req, res, next) => {
    try{
        const userId = getUserId(req, res);
        if(!userId) return;

        const { shippingAddress, paymentMethod } = req.body;
        const cartItems = await CartItem.find({ user: userId }).populate('product');

        if (!cartItems.length) return res.status(400).send('Cart is empty');

        const orderItems = [];
        let total = 0;

        for(const item of cartItems) {
            // Atomic update that decrements if stock is less than quantity
            const updatedProduct = await Product.findOneAndUpdate(
                {_id: item.product._id, stock: { $gte: item.quantity } }, //DB stock check and subtraction
                { $inc: {stock: -item.quantity } },
                { new: true }
            );

            if( !updatedProduct) {
                return res.status(400).send(`Insufficient stock or ${item.product.name}`);
            }

            orderItems.push({
                product: item.product._id,
                quantity: item.quantity,
                price: item.product.price
            });
            total += item.quantity * item.product.price;
        }
        // Creating orders
        const order = await Order.create({
            user: userId,
            items: orderItems,
            total,
            shippingAddress,
            paymentMethod
        });

        await CartItem.deleteMany({user: userId });
        res.json({ success: true, message: 'Order created successfully', order });

    } catch (error) {
        next(error);
    }
};

// handle order cancellation and interruptions

exports.cancelOrder = async (req, res, next) => {
    try {
        const userId = getUserId(req, res);
        if(!userId) return;
        // verify the user owns this particullar order with findOne
        const order = await Order.findOne({ _id:req.params.orderId, user: userId });

        if (!order) return res.status(400).send('Order not found');
        if (order.status !== 'pending') return res.status(400).send('Cannot cancel');

        // auto restock 
        const autoRestock = order.items.map(item => 
            Product.findByIdAndUpdate(item.product, {$inc: { stock: item.quantity } })
        );
        await Promise.all(autoRestock);

        order.status = 'cancelled';
        await order.save();

        res.json({ success: true, message: 'Order cancelled'});
    } catch (error) {
        next(error);
    }
};

// Handle order history 
exports.getOrderHistory = async (req, res, next) => {
    try {
        const userId = req.session && req.session.userId;
        if (!userId) return res.status(401).send('Authentication required');

        const orders = await Order.find({user: userId})
        .populate('items.product').sort({ createdAt: -1 });
        
        res.json({ success: true, orders });
    } catch (error) {
        next(error);
    }
}

// ==========================================
// ADMIN / STAFF ACTIONS
// ==========================================

// check and update paymentStatus
exports.updatePaymentStatus = async (req, res, next) => {
    try {
        const { orderId, paymentStatus } = req.body;

        await Order.findOneAndUpdate({_id: orderId}, { paymentStatus});
        res.json({success: true});
    } catch (error) {
        next(error);
    }
};

// update order status
exports.updateOrderStatus = async (req, res, next) => {
    try {
        const { orderId, status } = req.body;
        const validStatuses = ['pending', 'processing', 'shipped', 'cancelled'];

        if (!validStatuses.includes(status)) {
            return res.status(400).send('Invalid status');
        }
        
        const order = await Order.findOneAndUpdate(
            {_id: orderId},
            {status},
            {new: true, runValidators: true } //runValidators ensures the DB check applies
        );

        if (!order) return res.status(404).send('Order not found');
        
        res.json({ success: true, message: `Order updated to ${status}`, order });
    } catch (error) {
        next(error);
    }
}