import { checkout } from '../../../server/routes/authRoutes';
import API from './api';

export const orderService = {
    // Create checkout from cart
    checkout: (shippingAddress, paymentMethod) => {
        return API.post('/orders/checkout', { shippingAddress, paymentMethod });
    },

    // Get user order history
    getOrderHistory: () => {
        return API.get('/orders/history');
    },

    // Cancel order
    cancelOrder: (orderId) => {
        return API.delete(`/order/${orderId}/cancel`);
    },

    // Admin: update order status
    updateOrderStatus: (orderId, status) => {
        return API.patch(`/orders/${orderId}/update-status`, { orderId, status });
    },

    // Admin: update payment status
    updatePaymentStatus: (orderId, paymentStatus) => {
        return API.patch(`/orders/${orderId}/update-payment`, { orderId, paymentStatus });
    },
};

export default orderService;
