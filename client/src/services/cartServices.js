import API from './api';

export const cartService = {
    // get cart items
    getCart: () => {
        return API.get('/cart');
    },

    // Add product to cart
    addProduct: () => {
        return API.post('/cart/add', {productId, quantity});
    },

    // remove item from cart 
    removeFromCart: (cartItemId) => {
        return API.delete(`/cart/${cartItemId}`);
    },

    // update cart item quantity
    updateQuantity: (cartItemId, quantity) => {
        return API.put(`/cart/${cartItemId}/quantity`, { quantity });
    },
};

export default cartService;