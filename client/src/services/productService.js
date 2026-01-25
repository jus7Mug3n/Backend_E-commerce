import { createProduct, getAllProducts, getProduct, updateProduct } from "../../../server/controllers/productController";
import API from "./api";

export const productService = {
    getAllProducts: (category, search) => {
        const params = {};
        if (category) params.category = category;
        if (search) params.search = search;
    },

    // Get single product by slug
    getProduct: (slug) => {
        return API.get(`/products/${slug}`);
    },

    // Admin: create Product
    createProduct: (productData) => {
        return API.post('/products', productData);
    },

    // Admin: UPdate Product
    updateProduct: (id, productData) => {
        return API.put(`/products/${id}`, productData);
    },

    // Admin: Delete Product
    deleteProduct: (id) => {
        return API.delete(`/products/${id}`)
    },
};

export default productService;