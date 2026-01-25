const User = require('../models/Users');

// User Registration
exports.register = async (req, res, next) => {
    try {
        const { username, email, password, confirmPassword } = req.body;

        if (!username || !email || !password) {
            return res.status(400).send('All fields are required');
        }

        if (password !== confirmPassword) {
            return res.status(400).send('Passwords do not match');
        }

        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).send('User already exists');
        }

        user = await User.create({
            username,
            email,
            password,
            roles: 'customer'
        });

        req.session.userId = user._id;
        req.session.role = user.roles;

        res.json({ success: true, message: 'User registered successfully', user: { id: user._id, username, email: user.email, roles: user.roles } });
    } catch (error) {
        next(error);
    }
};

// User Login
exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).send('Email and password are required');
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).send('Invalid credentials');
        }

        const isPasswordValid = await user.comparePassword(password);
        if (!isPasswordValid) {
            return res.status(401).send('Invalid credentials');
        }

        req.session.userId = user._id;
        req.session.role = user.roles;

        res.json({ success: true, message: 'Login successful', user: { id:user._id, username: user.username, email: user.email, roles: user.roles} });
    } catch (error) {
        next(error);
    }
};

// User Logout
exports.logout = (req, res, next) => {
    req.session.destroy((err) => {
        if (err) {
            return next(err);
        }
        res.json({ success: true, message: 'Logged out successfully' });
    });
};

// Get Profile
exports.getProfile = async (req, res, next) => {
    try {
        const userId = req.session?.userId;
        if (!userId) return res.status(401).send('Authentication required');

        const user = await User.findById(userId).select('-password');
        res.json({ success: true, user });
    } catch (error) {
        next(error);
    }
};

// Update Profile
exports.updateProfile = async (req, res, next) => {
    try {
        const userId = req.session?.userId;
        if (!userId) return res.status(401).send('Authentication required');

        const { username, address } = req.body;

        const user = await User.findByIdAndUpdate(
            userId,
            { username, address },
            { new: true, runValidators: true }
        ).select('-password');

        res.json({ success: true, message: 'Profile updated', user });
    } catch (error) {
        next(error);
    }
};
