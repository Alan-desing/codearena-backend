const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/', (req, res) => {
  res.send('API funcionando');
});

module.exports = app;

const authRoutes = require('./routes/auth.routes');

app.use('/api/auth', authRoutes);

const torneosRoutes = require('./routes/torneos.routes');

app.use('/api/torneos', torneosRoutes);

const rankingRoutes = require('./routes/ranking.routes');

app.use('/api/ranking', rankingRoutes);