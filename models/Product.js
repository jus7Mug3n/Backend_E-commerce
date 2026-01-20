const {name} = require ('ejs');
const mongoose = require ('mongoose');
const slug = require('slugify');

const productSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    slug: { type: String, unique: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, minimum: 0 },
    category: { type: String, index: true },
    stock: { type: Number, required: true, minimum: 0 },
    currency: { type: String, default: 'NGN', required: true },
    images: [{ type: String }],
    inStock: { type: Boolean, default: true },
    tags: [{ type: String }]
}, { timestamps: true });

productSchema.pre('save', function (next) {
    if (this.isModified('name') || this.slug){
        this.slug = slug(this.name, { lower: true, strict: true });
    };
    next();
});

module.exports = mongoose.model('Product', productSchema);