const express = require('express');
const { pool } = require('../config/db');

const router = express.Router();

// GET /api/pets - List all pets
router.get('/', async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT * FROM pets ORDER BY created_at DESC');
    res.json({ data: rows });
  } catch (error) {
    next(error);
  }
});

// POST /api/pets - Create a pet
router.post('/', async (req, res, next) => {
  try {
    const { name, species, breed, age_years, weight_kg } = req.body;
    if (!name || !species) {
      return res.status(400).json({ error: 'name and species are required' });
    }
    const [result] = await pool.query(
      'INSERT INTO pets (name, species, breed, age_years, weight_kg) VALUES (?, ?, ?, ?, ?)',
      [name, species, breed || null, age_years || null, weight_kg || null]
    );
    res.status(201).json({
      data: { id: result.insertId, name, species, breed, age_years, weight_kg },
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
