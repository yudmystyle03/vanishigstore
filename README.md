# Vanishing Store

Toko top up game, voucher, pulsa, dan token PLN. Pesanan dikirim ke WhatsApp toko dan diproses manual.

## Isi folder

| File | Isi |
|---|---|
| `toko.js` | Nomor WhatsApp, jam buka, cara bayar, flash sale, ulasan |
| `katalog.js` | Daftar produk dan harga, satu baris per item: `nama item = harga` |
| `index.html` | Halaman dan tampilan |
| `situs.js` | Logika situs |
| `api/cek-id.js` | Pengecek ID game, berjalan di server |

## Menjalankan di Vercel

1. Impor repo ini di Vercel. Framework Preset: Other, tanpa build command.
2. Tambahkan Environment Variable `NEFERBYTE_KEY`.
3. Deploy ulang setelah kunci diisi.

Tanpa kunci itu situs tetap jalan, tetapi pembeli diminta menulis nickname untuk dicocokkan manual.

## Percobaan lokal

Jalankan `npx vercel dev`, lalu buka alamat yang muncul.
