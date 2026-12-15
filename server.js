require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const { notFound, errorHandler } = require('./middleware/error');

const app = express();
app.use(helmet({ crossOriginResourcePolicy:false }));
const allowedOrigins = new Set([
  process.env.CLIENT_URL || 'http://localhost:5173',
  ...(process.env.NODE_ENV !== 'production' ? ['http://localhost:5173', 'http://127.0.0.1:5173'] : [])
]);
app.use(cors({ origin:(origin, callback) => callback(null, !origin || allowedOrigins.has(origin)), credentials:true }));
app.use(express.json({ limit:'1mb' }));
app.use(morgan('dev'));

app.get('/api/health', (req, res) => res.json({ status:'ok', database:mongoose.connection.readyState === 1?'connected':'disconnected' }));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));
app.use('/api/assessments', require('./routes/assessments'));
app.use('/api/careers', require('./routes/careers'));
app.use('/api/skills', require('./routes/skills'));
app.use('/api/roadmaps', require('./routes/roadmaps'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/dashboard', require('./routes/dashboard'));
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
async function start() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/careerpath_ai');
    app.listen(PORT, () => console.log(`CareerPath AI backend running on http://localhost:${PORT}`));
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    app.listen(PORT, () => console.log(`Backend started without database on http://localhost:${PORT}`));
  }
}
start();
