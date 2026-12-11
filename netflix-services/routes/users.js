const express = require('express');
const router = express.Router();
const User = require('../model/users'); // Ensure this path is correct

// Register
router.post('/register', async (req, res) => {
    const { email, password } = req.body;
    try {
        let existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ success: false, msg: 'User already exists' });
        }
        const user = new User({ email, password });
        await user.save();

        res.status(201).json({ success: true, msg: 'User registered successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, msg: 'Server error' });
    }
});

// Login
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ success: false, msg: 'Invalid credentials' });
        }
        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(400).json({ success: false, msg: 'Invalid credentials' });
        }
        res.json({ success: true, msg: 'Login successful', userId: user._id });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, msg: 'Server error' });
    }
});

module.exports = router;
