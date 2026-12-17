const mongoose = require('mongoose');
const Rescate = require('../models/Rescate');

const idValido = (id) => mongoose.Types.ObjectId.isValid(id);

// GET /api/rescates  (filtros opcionales: ?estado=&categoria=&urgencia=&ciudad=)
const listarRescates = async (req, res, next) => {
  try {
    const filtro = {};
    const texto = (v) => (typeof v === 'string' ? v : '');
    if (texto(req.query.estado)) filtro.estado = texto(req.query.estado);
    if (texto(req.query.categoria)) filtro.categoria = texto(req.query.categoria);
    if (texto(req.query.urgencia)) filtro.urgencia = texto(req.query.urgencia);
    if (texto(req.query.ciudad)) {
      const ciudad = texto(req.query.ciudad).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filtro['ubicacion.ciudad'] = new RegExp(`^${ciudad}$`, 'i');
    }

    const rescates = await Rescate.find(filtro).sort({ createdAt: -1 });
    res.status(200).json({ ok: true, total: rescates.length, data: rescates });
  } catch (error) {
    next(error);
  }
};

// GET /api/rescates/:id
const obtenerRescate = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!idValido(id)) return res.status(400).json({ ok: false, mensaje: 'ID no válido' });

    const rescate = await Rescate.findById(id);
    if (!rescate) return res.status(404).json({ ok: false, mensaje: 'Rescate no encontrado' });

    res.status(200).json({ ok: true, data: rescate });
  } catch (error) {
    next(error);
  }
};

// POST /api/rescates
const crearRescate = async (req, res, next) => {
  try {
    const rescate = await Rescate.create(req.body);
    res.status(201).json({ ok: true, mensaje: 'Rescate registrado correctamente', data: rescate });
  } catch (error) {
    next(error);
  }
};

// PUT /api/rescates/:id
const actualizarRescate = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!idValido(id)) return res.status(400).json({ ok: false, mensaje: 'ID no válido' });

    const rescate = await Rescate.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true
    });
    if (!rescate) return res.status(404).json({ ok: false, mensaje: 'Rescate no encontrado' });

    res.status(200).json({ ok: true, mensaje: 'Rescate actualizado correctamente', data: rescate });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/rescates/:id
const eliminarRescate = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!idValido(id)) return res.status(400).json({ ok: false, mensaje: 'ID no válido' });

    const rescate = await Rescate.findByIdAndDelete(id);
    if (!rescate) return res.status(404).json({ ok: false, mensaje: 'Rescate no encontrado' });

    res.status(200).json({ ok: true, mensaje: 'Rescate eliminado correctamente', data: rescate });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  listarRescates,
  obtenerRescate,
  crearRescate,
  actualizarRescate,
  eliminarRescate
};
