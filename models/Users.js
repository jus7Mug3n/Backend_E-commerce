const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const addressSchema = new mongoose.Schema({
    line1 : String,
    line2 : String,
    city : String,
    state : String,
    country: String,
    postalCode:String
}, {_id: false});


const userSchema = new mongoose.Schema({
    username : { type: String, required: true, trim: true},
    email : { type: String, required: true, trim: true, lowercase: true, unique: true},
    password : { type: String, required: true},
    roles: { type:String, enum: ['customer', 'admin'], default: 'customer' },
    address: addressSchema
}, { timestamps: true});

userSchema.pre('save', async function (next){
    if (!this.isModified('password')) return next();
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
    // Add password hashing logic here
})
userSchema.methods.comparePassword = async function (candidatePassword) {
    return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model("User", userSchema);
