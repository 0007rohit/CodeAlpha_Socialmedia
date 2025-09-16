const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Comment = require('../models/Comment');
router.post('/', auth, async (req, res) => {
const comment = await Comment.create({ ...req.body, author:
req.user._id });
res.json(comment);
});
router.get('/task/:taskId', auth, async (req, res) => {
const comments = await Comment.find({ task:
req.params.taskId }).populate('author', 'name');
res.json(comments);
});
module.exports = router;