const mongoose = require('mongoose');
const projectSchema = new mongoose.Schema({
title: { type: String, required: true },
description: String,
owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required:
true },
members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
columns: [{
_id: false,
id: String, // uuid or short id
title: String,
order: Number
}],
}, { timestamps: true });
module.exports = mongoose.model('Project', projectSchema);