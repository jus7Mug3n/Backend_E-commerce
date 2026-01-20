const Product = require('../models/Product');

// Get all products
exports.getAllProducts = async (req, res, next) => {
    try {
        const { category, search } = req.query;
        let filter = {};

        if (category) filter.category = category;
        if (search) {
            filter.$or = [
                { name: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } }
            ];
        }

        const products = await Product.find(filter).sort({ createdAt: -1 });
        res.render('products/list', { title: 'Products', products });
    } catch (error) {
        next(error);
    }
};

// Get single product
exports.getProduct = async (req, res, next) => {
    try {
        const { slug } = req.params; //Slugs for better SEO
        const product = await Product.findOne({ slug });

        if (!product) {
            return res.status(404).send('Product not found');
        }

        res.render('products/detail', { title: product.name, product });
    } catch (error) {
        next(error);
    }
};

// Create product (Admin only)
exports.createProduct = async (req, res, next) => {
    try {
        const { name, description, price, category, stock, currency, images, tags } = req.body;

        if (!name || !description || !price || !stock) {
            return res.status(400).send('Required fields missing');
        }

        const product = await Product.create({
            name,
            description,
            price,
            category,
            stock,
            currency: currency || 'NGN',
            images: images || [],
            tags: tags || [],
            inStock: stock > 0
        });

        res.json({ success: true, message: 'Product created', product });
    } catch (error) {
        next(error);
    }
};

// Update product (Admin only)
exports.updateProduct = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { name, description, price, category, stock, images, tags } = req.body;

        const product = await Product.findByIdAndUpdate(
            id,
            { name, description, price, category, stock, images, tags, inStock: stock > 0 },
            { new: true, runValidators: true }
        );

        if (!product) {
            return res.status(404).send('Product not found');
        }

        res.json({ success: true, message: 'Product updated', product });
    } catch (error) {
        next(error);
    }
};

// Delete product (Admin only)
exports.deleteProduct = async (req, res, next) => {
    try {
        const { id } = req.params;

        const product = await Product.findByIdAndDelete(id);
        if (!product) {
            return res.status(404).send('Product not found');
        }

        res.json({ success: true, message: 'Product deleted' });
    } catch (error) {
        next(error);
    }
};
