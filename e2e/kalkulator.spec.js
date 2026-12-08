const { test, expect } = require('@playwright/test');

test('Pengguna dapat mengisi angka, klik tombol Hitung, dan melihat hasil di layar', async ({ page }) => {
  // 1. Buka halaman utama website
  await page.goto('/');

  // 2. Pastikan judul halaman tampil
  await expect(page.locator('h1')).toHaveText('Aplikasi Kalkulator SQA');

  // 3. Ketik angka 12 dan 8 pada form input
  await page.fill('#input-angka1', '12');
  await page.fill('#input-angka2', '8');

  // 4. Klik tombol Hitung Sekarang
  await page.click('#btn-hitung');

  // 5. Verifikasi teks hasil muncul di layar browser
  await expect(page.locator('#teks-hasil')).toHaveText('Hasil Penjumlahan: 20');
});