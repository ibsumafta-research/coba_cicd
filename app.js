const express = require('express');
const tambah = require('./kalkulator');
const pool = require('./db');

const app = express();
app.use(express.json());
app.use(express.static('public'));

// Endpoint 1: Hitung dan simpan hasil ke PostgreSQL
app.post('/api/hitung', async (req, res) => {
  const { angka1, angka2 } = req.body;

  if (typeof angka1 !== 'number' || typeof angka2 !== 'number') {
    return res.status(400).json({ error: 'Input angka1 dan angka2 harus berupa angka' });
  }

  const hasil = tambah(angka1, angka2);

  try {
    const query = 'INSERT INTO riwayat_hitung (angka1, angka2, hasil) VALUES ($1, $2, $3) RETURNING *';
    const result = await pool.query(query, [angka1, angka2, hasil]);
    return res.status(201).json(result.rows[0]);
  } catch (err) {
    return res.status(500).json({ error: 'Gagal menyimpan ke database' });
  }
});

// Endpoint 2: Ambil semua riwayat dari PostgreSQL
app.get('/api/riwayat', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM riwayat_hitung ORDER BY id ASC');
    return res.status(200).json(result.rows);
  } catch (err) {
    return res.status(500).json({ error: 'Gagal mengambil data dari database' });
  }
});

module.exports = app;