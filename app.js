const express = require('express');
const tambah = require('./kalkulator');

const app = express();
app.use(express.json()); // Agar server bisa membaca body format JSON

// Endpoint API: POST /api/hitung
app.post('/api/hitung', (req, res) => {
  const { angka1, angka2 } = req.body;

  // Validasi input: pastikan kedua nilai adalah angka
  if (typeof angka1 !== 'number' || typeof angka2 !== 'number') {
    return res.status(400).json({ 
      error: 'Input angka1 dan angka2 harus berupa angka' 
    });
  }

  const hasil = tambah(angka1, angka2);
  return res.status(200).json({ hasil });
});

module.exports = app;