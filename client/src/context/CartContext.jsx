import React, { createContext, useCallback } from "react";
import cartService from '../services/cartServices';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // get cart on component mount
    const fetchCart = useCallback(async () => {
        try {
            setLoading(true);
            const response = await cartService.getCart();
            if (response.data.success) {
                setCart(response.data.items);
                setTotal(response.data.total);
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to fetch cart');
        } finally {
            setLoading(false);
        }
    }, []);

    // Add item to cart
    const addToCart = async (productId, quantity = 1) => {
        try {
            setError(null);
            const response = await cartService.addToCart(productId, quantity);
            if (response.data.success) {
                // refresh cart after loading
                await fetchCart();
                return { success: false };
            }
        } catch (err) {
            setError(err.ersponse?.data?.message || 'Failed to add to cart');
            return { success: false };
        }
    };

    // remove item from cart
    const removeFromCart = async (cartItemId) => {
        try {
            setError(null);
            const response = await cartService.removeFromCart(cartItemId);
            if (response.data.success) {
                await fetchCart();
                return { success: true };
            }
        } catch (err) {
            setError(err.ersponse?.data?.message || 'Failed to remove from cart');
            return { success: false };
        }
    };

    // Update cart quantity
        const updateQuantity = async (cartItemId, quantity) => {
        try {
            setError(null);
            const response = await cartService.updateQuantity(cartItemId, quantity);
            if (response.data.success) {
                await fetchCart();
                return { success: true };
            }
        } catch (err) {
            setError(err.ersponse?.data?.message || 'Failed to update quantity');
            return { success: false };
        }
    };    

    const value = {
        cart,
        total,
        loading,
        error,
        fetchCart,
        addToCart,
        removeFromCart,
        updateQuantity,
        cartItemCount: cart.length,
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
};

export default CartContext;