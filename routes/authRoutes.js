const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.get('/register', (req, res) => {
    res.render('auth/register', { title: 'Register' });
});

router.post('/register', authController.register);

router.get('/login', (req, res) => {
    res.render('auth/login', { title: 'Login' });
});

router.post('/login', authController.login);

router.get('/logout', authController.logout);

router.get('/profile', authController.getProfile);

router.put('/profile', authController.updateProfile);

module.exports = router;
