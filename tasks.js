const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Task = require('../models/Task');

router.post('/', auth, async (req, res) => {
const task = await Task.create({ ...req.body, createdBy: req.user._id });
res.json(task);
});
router.patch('/:id', auth, async (req, res) => {
const updated = await Task.findByIdAndUpdate(req.params.id, req.body, {
new: true });
res.json(updated);
});
router.get('/project/:projectId', auth, async (req, res) => {
const tasks = await Task.find({ project:
req.params.projectId }).populate('assignees', 'name email');
res.json(tasks);
});
module.exports = router;