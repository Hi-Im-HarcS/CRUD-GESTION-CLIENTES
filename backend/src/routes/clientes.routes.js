const express = require('express');
const pool = require('../db');

const router = express.Router();

/* GET todos */
router.get('/', async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM clientes');
  res.json(rows);
});

/* GET por ID */
router.get('/:id', async (req, res) => {
  const [rows] = await pool.query(
    'SELECT * FROM clientes WHERE id = ?',
    [req.params.id]
  );

  if (rows.length === 0) {
    return res.status(404).json({ error: 'Cliente no encontrado' });
  }

  res.json(rows[0]);
});

/* POST crear */
router.post('/', async (req, res) => {
  const { nombre, documento, correo } = req.body;

  if (!nombre || nombre.length < 3)
    return res.status(400).json({ error: 'Nombre inválido' });

  if (!/^\d{6,}$/.test(documento))
    return res.status(400).json({ error: 'Documento inválido' });

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo))
    return res.status(400).json({ error: 'Correo inválido' });

  try {
    const [result] = await pool.query(
      'INSERT INTO clientes (nombre, documento, correo) VALUES (?, ?, ?)',
      [nombre, documento, correo]
    );

    res.status(201).json({ id: result.insertId });
  } catch (e) {
    if (e.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Documento duplicado' });
    }
    res.status(500).json({ error: 'Error al crear cliente' });
  }
});

/* PUT actualizar */
router.put('/:id', async (req, res) => {
  const { nombre, documento, correo } = req.body;

  const [result] = await pool.query(
    'UPDATE clientes SET nombre=?, documento=?, correo=? WHERE id=?',
    [nombre, documento, correo, req.params.id]
  );

  if (result.affectedRows === 0) {
    return res.status(404).json({ error: 'Cliente no encontrado' });
  }

  res.json({ mensaje: 'Cliente actualizado' });
});

/* DELETE */
router.delete('/:id', async (req, res) => {
  const [result] = await pool.query(
    'DELETE FROM clientes WHERE id = ?',
    [req.params.id]
  );

  if (result.affectedRows === 0) {
    return res.status(404).json({ error: 'Cliente no encontrado' });
  }

  res.json({ mensaje: 'Cliente eliminado' });
});

module.exports = router;