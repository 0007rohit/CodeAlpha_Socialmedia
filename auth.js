const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
router.post('/register', async (req, res) => {
const { name, email, password } = req.body;
let user = await User.findOne({ email });
if (user) return res.status(400).json({ message: 'Email used' });
user = await User.create({ name, email, password });
const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
expiresIn: '7d' });
res.json({ token, user: { _id: user._id, name: user.name, email:
user.email } });
});

router.post('/login', async (req, res) => {
const { email, password } = req.body;
const user = await User.findOne({ email });
if (!user) return res.status(400).json({ message: 'Invalid credentials' });
const ok = await user.comparePassword(password);
if (!ok) return res.status(400).json({ message: 'Invalid credentials' });
const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
expiresIn: '7d' });
res.json({ token, user: { _id: user._id, name: user.name, email:
user.email } });
});
module.exports = router;