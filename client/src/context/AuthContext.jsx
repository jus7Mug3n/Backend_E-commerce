import React, { Children, createContext, useEffect } from "react";
import authService from '../services/authServices';

export const AuthContext = createContext();
// provide Authentication
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // check user login status on mount
    useEffect(() => {
        const checkAuth = async () => {
            try {
                const response = await authService.getProfile();
                if(response.data.success) {
                    setUser(response.data.user);
                }
            } catch (err) {
                // if user is not logged in
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        checkAuth();
    }, []);
// Handle login Auth callback
    const login = async (email, password) => {
        try {
            setError(null);
            const response = await authService.login({ email, password });
            if (response.data.success) {
                setUser(response.data.user);
                return { success: true };
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed');
            return { success: false, error: err.response?.data?.message };
        }
    };
// Handle registration auth callback
    const register = async (username, email, password, confirmPassword ) => {
        try {
            setError(null);
            const response = await authService.register({ username,email, password, confirmPassword });
            if (response.data.success) {
                setUser(response.data.user);
                return { success: true };
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
            return { success: false, error: err.response?.data?.message };
        }
    };
//  Handles logout auth callback
    const logout = async () => {
        try {
            await authService.logout();
            setUser(null);
        } catch (err) {
            console.error('Logout error:', err);
        }
    };

    const value = {
        user,
        loading,
        error,
        login,
        register,
        logout,
        isAuthenticated: !!user,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );

};

export default AuthContext