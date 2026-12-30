/* ============================================================
   PENGATURAN TOKO
   Ubah file ini untuk nomor WhatsApp, jam buka, cara bayar,
   flash sale, dan ulasan. Daftar produk ada di katalog.js.
   ============================================================ */

const TOKO = {
  nama: 'Vanishing Store',
  wa: '6288803536892',  // nomor WhatsApp toko
  cekId: '/api/cek-id', // alamat pengecek ID game (file api/cek-id.js di server)
  kode: 'VS',           // awalan nomor pesanan
  buka: 9, tutup: 22,   // jam layanan, WIB
  margin: 0,            // persen yang ditambahkan ke semua harga, contoh: 3
  hargaContoh: true     // ubah ke false setelah harga kamu periksa
};

// biaya = tambahan rupiah untuk cara bayar itu (0 kalau tidak ada)
const BAYAR = [
  {grup: 'QRIS', isi: [{nama: 'QRIS (semua aplikasi)', biaya: 0}]},
  {grup: 'E-Wallet', isi: [{nama: 'DANA', biaya: 0}, {nama: 'GoPay', biaya: 0}, {nama: 'OVO', biaya: 0}, {nama: 'ShopeePay', biaya: 0}, {nama: 'LinkAja', biaya: 0}]},
  {grup: 'Transfer bank', isi: [{nama: 'BCA', biaya: 0}, {nama: 'BRI', biaya: 0}, {nama: 'BNI', biaya: 0}, {nama: 'Mandiri', biaya: 0}]}
];

// Selesai otomatis pada waktu "sampai", lalu harga kembali ke harga di katalog.js.
// "item" harus sama persis dengan nama item di katalog.js.
// Item hanya tampil kalau harganya lebih murah dari harga di katalog.js.
const FLASH = {
  sampai: '2027-01-03T23:59:00+07:00',
  isi: [
    {game: 'ff', item: '100 Diamonds', harga: 13146},
    {game: 'ff', item: '210 Diamonds', harga: 28853},
    {game: 'ml', item: '148 Diamonds (134 + 14 bonus)', harga: 46372}
  ]
};

// Produk yang tampil di bagian "Game pilihan"
const PILIHAN = ['ml', 'ff', 'pubgm', 'mcgg', 'val', 'rbx', 'ffmax', 'hok', 'mlmy', 'mlph'];

// Isi dengan ulasan asli dari pembeli. Selama kosong, bagian ulasan tidak tampil.
// contoh: {nama: 'Rian', game: 'Free Fire', bintang: 5, isi: 'Tulis ulasannya di sini'}
const ULASAN = [];
