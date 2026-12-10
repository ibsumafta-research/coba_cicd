const app = require('./app');
const pool = require('./db');

const PORT = process.env.PORT || 3000;

async function mulaiServer() {
  // Pastikan tabel database tersedia sebelum server web menerima pengunjung
  await pool.query(`
    CREATE TABLE IF NOT EXISTS riwayat_hitung (
      id SERIAL PRIMARY KEY,
      angka1 INT NOT NULL,
      angka2 INT NOT NULL,
      hasil INT NOT NULL
    );
  `);

  app.listen(PORT, () => {
    console.log(`Server web berjalan di http://localhost:${PORT}`);
  });
}

mulaiServer();