const express = require('express');
const router = express.Router();

const { usuarios } = require('../data/db');

// GET ranking
router.get('/', (req, res) => {
  const ranking = [...usuarios].sort(
    (a, b) => b.puntuacionTotal - a.puntuacionTotal
  );

  res.json(ranking);
});

module.exports = router;