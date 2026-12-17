const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rescateRoutes = require('./routes/rescateRoutes');
const { noEncontrado, manejarErrores } = require('./middlewares/errorHandler');

const app = express();

app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(express.json({ limit: '100kb' }));
app.use(morgan('dev'));

app.get('/', (req, res) => {
  res.json({ ok: true, mensaje: 'API Sistema de Control de Rescate de Animales', version: '1.0.0' });
});

app.get('/api/health', (req, res) => {
  res.json({ ok: true, estado: 'Servidor funcionando', fecha: new Date().toISOString() });
});

app.use('/api/rescates', rescateRoutes);

app.use(noEncontrado);
app.use(manejarErrores);

module.exports = app;
