const { Router } = require('express');
const {
  listarRescates,
  obtenerRescate,
  crearRescate,
  actualizarRescate,
  eliminarRescate
} = require('../controllers/rescateController');

const router = Router();

router.route('/').get(listarRescates).post(crearRescate);
router.route('/:id').get(obtenerRescate).put(actualizarRescate).delete(eliminarRescate);

module.exports = router;
