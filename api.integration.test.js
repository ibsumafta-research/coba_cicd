const request = require('supertest');
const app = require('./app');

describe('Integration Test: Endpoint POST /api/hitung', () => {
  
  // Skenario 1: Alur normal (Happy Path)
  test('Harus mengembalikan status 200 dan hasil penjumlahan yang benar', async () => {
    const response = await request(app)
      .post('/api/hitung')
      .send({ angka1: 10, angka2: 15 }); // Mengirim payload JSON

    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual({ hasil: 25 });
  });

  // Skenario 2: Penanganan error validasi (Negative Case)
  test('Harus mengembalikan status 400 jika input bukan angka', async () => {
    const response = await request(app)
      .post('/api/hitung')
      .send({ angka1: 'sepuluh', angka2: 15 });

    expect(response.statusCode).toBe(400);
    expect(response.body).toHaveProperty('error');
  });

});