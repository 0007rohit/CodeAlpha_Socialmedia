const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Project = require('../models/Project');
router.post('/', auth, async (req, res) => {
const { title, description, columns } = req.body;
const project = await Project.create({ title, description, owner:
req.user._id, members: [req.user._id], columns });
res.json(project);
});
router.get('/', auth, async (req, res) => {
const projects = await Project.find({ members: req.user._id });
res.json(projects);
});
router.get('/:id', auth, async (req, res) => {
const project = await Project.findById(req.params.id).populate('members',
'name email');
res.json(project);
});
module.exports = router;