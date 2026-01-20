const mongoose  = require("mongoose");

const orderSchema = new mongoose.Schema({
    user: {type: mongoose.Schema.Types.ObjectId, ref: 'user', required: true, index: true},// Links to customer placing the order using index for fast lookups
    items: [
        {
            product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
            quantity: { type: Number, required: true, min: 1},
            price: { type: Number, required: true}
        }
    ], // Array of items in the order
    total: { type: Number, required: true, min: 0 }, //Order total amount
    status: { type: String, enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'], default: 'pending' }, //Order lifecycle status
    shippingAddress: {
        line1 : String,
        line2 : String,
        city : String,
        state : String,
        country: String,
        postalCode:String
    }, //delivery details
    paymentMethod: {type: String, enum: ['debit_card', 'bank_transfer'], required: true},
    paymentStatus: { type: String, enum: ['pending', 'paid', 'failed'], default: 'pending' },
    notes: String
}, {timestamps: true});

module.exports = mongoose.model("Order", orderSchema);