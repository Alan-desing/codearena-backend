const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');

const { torneos } = require('../data/db');
const verificarToken = require('../middlewares/auth');
const autorizarRoles = require('../middlewares/autorizarRoles');

// GET TODOS (público)
router.get('/', (req, res) => {
  res.json(torneos);
});

// CREAR TORNEO (solo admin)
router.post('/', verificarToken, autorizarRoles('admin'), (req, res) => {
  const { nombre, fechaInicio, duracion } = req.body;

  if (!nombre || !fechaInicio || !duracion) {
    return res.status(400).json({ error: 'Faltan datos' });
  }

  const nuevoTorneo = {
    id: uuidv4(),
    nombre,
    fechaInicio,
    duracion,
    problemas: [],
    participantes: [],
    estado: 'inscripcion'
  };

  torneos.push(nuevoTorneo);

  res.json({ msg: 'Torneo creado', torneo: nuevoTorneo });
});

// INSCRIBIRSE
router.post('/:id/inscribirse', verificarToken, (req, res) => {
  const torneo = torneos.find(t => t.id === req.params.id);

  if (!torneo) {
    return res.status(404).json({ error: 'Torneo no encontrado' });
  }

  if (torneo.estado !== 'inscripcion') {
    return res.status(400).json({ error: 'Inscripciones cerradas' });
  }

  if (torneo.participantes.includes(req.usuario.id)) {
    return res.status(400).json({ error: 'Ya estás inscripto' });
  }

  torneo.participantes.push(req.usuario.id);

  res.json({ msg: 'Inscripción exitosa' });
});

module.exports = router;