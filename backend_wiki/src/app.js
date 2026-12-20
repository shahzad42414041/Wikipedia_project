const express = require('express');
const cors = require('cors');
const { notFound, errorHandler } = require('./middlewares/error');

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL ? process.env.CLIENT_URL.split(',').map((s) => s.trim()) : true }));
app.use(express.json({ limit: '1mb' }));

app.get('/', (_req, res) => res.json({ ok: true, name: 'Wiki API' }));
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/articles', require('./routes/articleRoutes'));

app.use(notFound);
app.use(errorHandler);
module.exports = app;
