const express = require('express');
const db = require('../config/db');
const { authMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/summary', authMiddleware, (req, res) => {
  const q1 = new Promise((resolve) => {
    db.query('SELECT COUNT(*) AS count FROM crops', (err, rows) => {
      if (err) return resolve({ cropsCount: 0 });
      resolve({ cropsCount: rows[0].count });
    });
  });

  const q2 = new Promise((resolve) => {
    db.query('SELECT COALESCE(SUM(quantity),0) AS qty FROM livestock', (err, rows) => {
      if (err) return resolve({ livestockCount: 0 });
      resolve({ livestockCount: rows[0].qty });
    });
  });

  const q3 = new Promise((resolve) => {
    db.query('SELECT COALESCE(SUM(amount),0) AS income FROM sales', (err, rows) => {
      if (err) return resolve({ income: 0 });
      resolve({ income: rows[0].income });
    });
  });

  const q4 = new Promise((resolve) => {
    db.query('SELECT COALESCE(SUM(amount),0) AS expenses FROM expenses', (err, rows) => {
      if (err) return resolve({ expenses: 0 });
      resolve({ expenses: rows[0].expenses });
    });
  });

  Promise.all([q1, q2, q3, q4]).then((parts) => {
    res.json({ ...parts[0], ...parts[1], ...parts[2], ...parts[3] });
  });
});

module.exports = router;

