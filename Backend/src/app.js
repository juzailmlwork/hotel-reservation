const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const { requestLogger } = require('./middleware/requestLogger');


function createApp() {
  const app = express();

  // Log every request (skipped under Jest so test output stays readable)
  if (process.env.NODE_ENV !== 'test') app.use(requestLogger());
  app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:5003' }));
  app.use(express.json());

  app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
  app.use('/api/auth', authRoutes);
  app.use('/api/users', userRoutes);

  app.use((req, res) => res.status(404).json({ message: 'Not found' }));

  return app;
}

module.exports = { createApp };
