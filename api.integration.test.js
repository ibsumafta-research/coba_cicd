const request = require('supertest');
const app = require('./app');
const pool = require('./db');

describe('Integration Test dengan Database PostgreSQL', () => {

  // 1. Setup: Buat tabel sementara sebelum seluruh tes berjalan
  beforeAll(async () => {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS riwayat_hitung (
        id SERIAL PRIMARY KEY,
        angka1 INT NOT NULL,
        angka2 INT NOT NULL,
        hasil INT NOT NULL
      );
    `);
  });

  // 2. Isolasi Data: Bersihkan isi tabel setiap kali pindah skenario tes
  beforeEach(async () => {
    await pool.query('TRUNCATE TABLE riwayat_hitung RESTART IDENTITY;');
  });

  // 3. Teardown: Tutup koneksi setelah semua tes selesai
  afterAll(async () => {
    await pool.end();
  });

  test('POST /api/hitung harus menyimpan data ke PostgreSQL dan mengembalikan status 201', async () => {
    const response = await request(app)
      .post('/api/hitung')
      .send({ angka1: 10, angka2: 15 });

    expect(response.statusCode).toBe(201);
    expect(response.body.hasil).toBe(25);
    expect(response.body.id).toBe(1); // Memastikan data benar-benar masuk ke DB dan mendapat ID
  });

  test('GET /api/riwayat harus mengambil data yang tersimpan di PostgreSQL', async () => {
    // Masukkan data uji terlebih dahulu
    await request(app).post('/api/hitung').send({ angka1: 5, angka2: 7 });

    // Uji pengambilan data
    const response = await request(app).get('/api/riwayat');

    expect(response.statusCode).toBe(200);
    expect(response.body.length).toBe(1);
    expect(response.body[0]).toMatchObject({
      angka1: 5,
      angka2: 7,
      hasil: 12,
    });
  });

  test('POST /api/hitung harus menolak input invalid dengan status 400 tanpa menyimpan ke DB', async () => {
    const response = await request(app)
      .post('/api/hitung')
      .send({ angka1: 'bukan_angka', angka2: 10 });

    expect(response.statusCode).toBe(400);

    // Pastikan database tetap kosong
    const cekDb = await pool.query('SELECT * FROM riwayat_hitung');
    expect(cekDb.rows.length).toBe(0);
  });

});