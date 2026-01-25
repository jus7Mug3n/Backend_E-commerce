import { getProfile, register, updateProfile } from "../../../server/controllers/authController";
import API from "./api";

export const authService = {
    // reg new users
    register: (userData) => {
        return API.post('/auth/register', userData);
    },

    // login existing users
    login: (credentials) => {
        return API.post('/auth/login', credentials);
    },

    // Log users out
    logout: () => {
        return API.post('/auth/logout');
    },

    // get user profile
    getProfile: (userData) => {
        return API.get('/auth/profile', userData);
    },

    // update user profiles
    updateProfile: (userData) => { 
        return API.put('/auth/profile', userData);
    },
};

export default authService;