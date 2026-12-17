const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rescateRoutes = require('./routes/rescateRoutes');
const { noEncontrado, manejarErrores } = require('./middlewares/errorHandler');
const { sanitizarPeticion } = require('./middlewares/sanitizar');

const app = express();

app.use(helmet());
// CORS: en producción solo se permite el dominio del frontend (ej. https://mi-app.vercel.app)
const origenes = (process.env.CORS_ORIGIN || '*').split(',').map((o) => o.trim());
app.use(cors({ origin: origenes.includes('*') ? '*' : origenes }));
app.use(express.json({ limit: '100kb' }));
app.use(sanitizarPeticion);
app.use(morgan('dev'));

app.get('/', (req, res) => {
  res.json({ ok: true, mensaje: 'API Sistema de Control de Rescate de Animales', version: '1.0.0' });
});

app.get('/api/health', (req, res) => {
  res.json({ ok: true, estado: 'Servidor funcionando', fecha: new Date().toISOString() });
});

app.use('/api/rescates', rescateRoutes);
app.use('/rescates', rescateRoutes); // misma API sin el prefijo /api (según la guía: GET /rescates)

app.use(noEncontrado);
app.use(manejarErrores);

module.exports = app;
