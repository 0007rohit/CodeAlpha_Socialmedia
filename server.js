require('dotenv').config();
const express = require('express');
const app = express();
const connectDB = require('./config/db');
connectDB(process.env.MONGO_URI).then(() => console.log('db connected'));

app.use(express.json());
app.use('/api/auth', require('./routes/auth'));
app.use('/api/projects', require('./routes/projects'));
app.use('/api/tasks', require('./routes/tasks'));
app.use('/api/comments', require('./routes/comments'));
app.listen(process.env.PORT || 4000, () => console.log('Server running'));