/* Logika situs. Pengaturan ada di toko.js, daftar produk di katalog.js. */
{
const $ = i => document.getElementById(i), $$ = q => [...document.querySelectorAll(q)];
const rp = n => 'Rp' + n.toLocaleString('id-ID');
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');
const simpan = {ambil(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } }, taruh(k, v) { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} }};
const nomor = TOKO.wa.replace(/\D/g, '').replace(/^0/, '62');
const wa = t => `https://wa.me/${nomor}?text=${encodeURIComponent(t)}`;
const dua = n => String(n).padStart(2, '0');

/* ---------- data ---------- */
const akhir = new Date(FLASH.sampai), kilatAktif = () => akhir > new Date();
const KOLOM_VOUCHER = ['hp|hp|Nomor WhatsApp penerima kode|081234567890'];
for (const g of KATALOG) {
  let grup = '';
  g.voucher = !g.kolom;
  g.kol = (g.kolom || KOLOM_VOUCHER).map(k => { const [jenis, id, label, contoh] = k.split('|'); return {jenis, id, label, contoh} });
  g.isi = g.item.trim().split('\n').filter(Boolean).flatMap(b => {
    if (b[0] === '#') { grup = b.slice(1).trim(); return [] }
    const i = b.lastIndexOf('=');
    return [{grup, nama: b.slice(0, i).trim(), dasar: Math.ceil(+b.slice(i + 1) * (1 + TOKO.margin / 100))}];
  });
}
const cariGame = id => KATALOG.find(g => g.id === id);
const kilat = (g, x) => kilatAktif() ? FLASH.isi.find(f => f.game === g.id && f.item === x.nama) : null;
const harga = (g, x) => kilat(g, x)?.harga ?? x.dasar;
const METODE = BAYAR.flatMap(b => b.isi.map(m => ({...m, grup: b.grup, penuh: b.grup === 'Transfer bank' ? 'Transfer ' + m.nama : m.nama})));

const ARTIKEL = [
 {id:'id-mobile-legends', judul:'Cara menemukan User ID dan Server Mobile Legends', ringkas:'Dua angka yang wajib benar sebelum memesan Diamonds.', motif:'gem', warna:'ice', isi:`<p>Setiap akun Mobile Legends punya dua angka: User ID dan Server. Keduanya dibutuhkan supaya Diamonds masuk ke akun yang tepat.</p><h2>Langkahnya</h2><ol><li>Buka Mobile Legends dan masuk ke akunmu.</li><li>Ketuk foto profil di pojok kiri atas.</li><li>Lihat angka di dekat nama akun, misalnya 12345678 (2201).</li></ol><h2>Mengisinya di formulir</h2><p>Angka di luar kurung diisi di User ID, yaitu 12345678. Angka di dalam kurung diisi di Server, yaitu 2201. Tanda kurungnya tidak perlu ditulis.</p><p>Periksa juga region akunmu. Diamonds region Indonesia, Malaysia, dan Filipina dijual terpisah.</p><a class="btn" href="#topup-ml">Top up Mobile Legends</a>`},
 {id:'tukar-voucher', judul:'Cara menukar voucher Google Play, Steam, dan Roblox', ringkas:'Tempat memasukkan kode setelah kamu menerimanya di chat.', motif:'card', warna:'green', isi:`<p>Kode voucher dikirim admin di chat WhatsApp. Pastikan kamu masuk ke akun yang benar sebelum menukarnya, karena kode hanya bisa dipakai sekali.</p><h2>Google Play</h2><p>Buka Play Store, ketuk foto profil, pilih Pembayaran & langganan, lalu Tukarkan kode.</p><h2>Steam</h2><p>Buka store.steampowered.com/account/redeemwalletcode, lalu masukkan kodenya.</p><h2>Roblox</h2><p>Buka roblox.com/redeem, masuk ke akunmu, lalu masukkan kodenya.</p><h2>Kalau kode ditolak</h2><p>Cek lagi huruf dan angkanya, terutama O dengan 0 dan I dengan 1. Kalau masih gagal, kirim tangkapan layar pesan kesalahannya ke admin.</p>`},
 {id:'aman-top-up', judul:'Top up aman tanpa memberi password', ringkas:'Yang boleh dan tidak boleh kamu kirim ke penjual.', motif:'star', warna:'violet', isi:`<p>Top up lewat ID tidak membutuhkan akses ke akunmu. Penjual cukup tahu ke ID mana item dikirim.</p><h2>Boleh dikirim</h2><ul><li>User ID, Player ID, Riot ID, atau nama server.</li><li>Nomor HP yang mau diisi pulsa.</li><li>Bukti pembayaran.</li></ul><h2>Jangan dikirim</h2><ul><li>Password akun game, email, atau media sosial.</li><li>Kode OTP atau kode verifikasi apa pun.</li><li>PIN e-wallet atau mobile banking.</li></ul><p>Kalau ada yang mengaku admin dan meminta salah satunya, jangan dijawab. Hubungi toko lewat tombol WhatsApp di situs ini.</p>`},
 {id:'hitung-win-rate', judul:'Berapa kemenangan untuk menaikkan win rate?', ringkas:'Rumus di balik kalkulator, lengkap dengan contohnya.', motif:'crown', warna:'gold', isi:`<p>Semakin banyak match yang sudah dimainkan, semakin berat menaikkan win rate. Rumusnya menghitung berapa kali kamu harus menang berturut-turut.</p><h2>Contoh</h2><p>Kamu sudah bermain 500 match dengan win rate 52%, jadi menang 260 kali. Targetmu 60%.</p><ol><li>60% dari 500 match adalah 300 kemenangan. Kurangnya 40.</li><li>Setiap kemenangan baru juga menambah jumlah match, jadi 40 dibagi 40% (100% dikurangi target).</li><li>Hasilnya 100 kemenangan beruntun: 360 menang dari 600 match, tepat 60%.</li></ol><a class="btn" href="#kalkulator">Buka kalkulator</a>`}
];

/* ---------- keadaan ---------- */
let s = {g: KATALOG[0].id, ids: {}, i: -1, q: 1, p: -1, nama: '', cat: '', promo: '', no: '', kirim: false, tab: 'Games', semua: false, k: 'wr', kv: {}, hg: 'ml'};
const game = () => cariGame(s.g), idku = () => s.ids[s.g] ??= {};
const kodeBaru = () => { const d = new Date(); return `${TOKO.kode}-${dua(d.getDate())}${dua(d.getMonth() + 1)}-${1000 + Math.floor(Math.random() * 9000)}` };
const total = () => s.i < 0 ? 0 : harga(game(), game().isi[s.i]) * s.q + (s.p < 0 ? 0 : METODE[s.p].biaya);

const gambar = g => `<span class="cov ${g.warna}"><svg aria-hidden="true"><use href="#m-${g.motif}"/></svg>${g.foto ? `<img src="${esc(g.foto)}" alt="" loading="lazy">` : ''}</span>`;

/* ---------- aturan: game, ID, item, dan bayar wajib terisi ---------- */
const AWALAN = {tsel: '0811 0812 0813 0821 0822 0823 0851 0852 0853', isat: '0814 0815 0816 0855 0856 0857 0858', xl: '0817 0818 0819 0859 0877 0878', axis: '0831 0832 0833 0838', tri: '0895 0896 0897 0898 0899', sf: '0881 0882 0883 0884 0885 0886 0887 0888 0889'};
const nol = v => v.replace(/[\s-]/g, '').replace(/^\+?62/, '0');
function salah(k) {
  const v = (idku()[k.id] || '').trim(), hp = v.replace(/[\s-]/g, '');
  if (!v) return k.jenis === 'pilih' ? `Pilih ${k.label} dulu.` : `Isi ${k.label} dulu.`;
  if (k.jenis === 'angka' && !/^\d{3,20}$/.test(v)) return `${k.label} hanya berisi angka, minimal 3 angka.`;
  if (k.jenis === 'hp' && !/^(\+?62|0)8\d{7,11}$/.test(hp)) return `${k.label} belum benar. Contoh: 081234567890.`;
  if (k.jenis === 'hp' && AWALAN[s.g] && !AWALAN[s.g].includes(nol(v).slice(0, 4))) {
    const lain = Object.keys(AWALAN).find(o => AWALAN[o].includes(nol(v).slice(0, 4)));
    return `Ini bukan nomor ${game().nama}.${lain ? ` Awalan ${nol(v).slice(0, 4)} milik ${cariGame(lain).nama}.` : ''}`;
  }
  if (k.jenis === 'meter' && !/^\d{11,12}$/.test(hp)) return `${k.label} harus 11 atau 12 angka.`;
  if (k.jenis === 'riot' && !/^.{2,}#.{2,}$/.test(v)) return 'Tulis Riot ID lengkap, contohnya Nama#TAG.';
  if (k.jenis === 'teks' && v.length < 2) return `${k.label} terlalu pendek.`;
  return '';
}
const cek = () => ({id: game().kol.map(salah).find(Boolean) || '', item: s.i < 0 ? 'Pilih nominal dulu.' : '', pay: s.p < 0 ? 'Pilih pembayaran dulu.' : ''});
const kurang = () => Object.entries(cek()).filter(([, v]) => v).map(([k]) => k);

function pesan() {
  const g = game(), x = g.isi[s.i], m = METODE[s.p], r = [`Halo ${TOKO.nama}, saya mau pesan:`, '', `*No. pesanan:* ${s.no}`, `*Game:* ${g.nama}`];
  g.kol.forEach(k => r.push(`*${k.label}:* ${(idku()[k.id] || '').trim()}`));
  const c = cekIni();
  if (c?.nama) r.push(`*${c.label}:* ${c.nama}`, `*Cek ID:* ${c.status === 'ada' ? 'ditemukan otomatis' : 'BELUM dicek otomatis, mohon dicocokkan'}`);
  r.push(`*Item:* ${x.nama}${kilat(g, x) ? ' (flash sale)' : ''}`, `*Harga:* ${rp(harga(g, x))}`, `*Jumlah:* ${s.q}`, `*Pembayaran:* ${m.penuh}`);
  if (m.biaya) r.push(`*Biaya pembayaran:* ${rp(m.biaya)}`);
  r.push(`*Total:* ${rp(total())}`);
  if (s.nama.trim()) r.push(`*Nama:* ${s.nama.trim()}`);
  if (s.promo.trim()) r.push(`*Kode promo:* ${s.promo.trim().toUpperCase()}`);
  if (s.cat.trim()) r.push(`*Catatan:* ${s.cat.trim()}`);
  return r.concat('', 'Mohon dicek dan kirim tujuan pembayarannya. Terima kasih.').join('\n');
}

/* ---------- beranda ---------- */
const kartu = g => `<a href="#topup-${g.id}">${gambar(g)}${g.isi.length ? '' : '<span class="kosong">Kosong</span>'}<div><b>${esc(g.nama)}</b><small>${esc(g.oleh)}</small></div></a>`;
function gambarKatalog() {
  const l = KATALOG.filter(g => g.jenis === s.tab), n = s.semua ? l.length : 18;
  $('kat').innerHTML = l.slice(0, n).map(kartu).join('');
  $('lagi').hidden = l.length <= n;
  $$('#tabs button').forEach(b => b.setAttribute('aria-pressed', b.textContent === s.tab));
}
let nyala = null;
function gambarKilat() {
  const on = kilatAktif() && FLASH.isi.length > 0;
  $('kilat').hidden = !on;
  if (on) $('ks').innerHTML = FLASH.isi.map(f => {
    const g = cariGame(f.game), i = g ? g.isi.findIndex(x => x.nama === f.item) : -1;
    return i < 0 ? '' : `<a href="#topup-${g.id}" data-kilat="${i}">${gambar(g)}<span><b>${esc(f.item)}</b><small>${esc(g.nama)}</small><br><s>${rp(g.isi[i].dasar)}</s><strong>${rp(f.harga)}</strong></span></a>`;
  }).join('');
}
function detik() {
  const on = kilatAktif();
  if (on) {
    const t = Math.floor((akhir - new Date()) / 1000);
    $('jam').innerHTML = '<span>Berakhir dalam</span>' + [[Math.floor(t / 86400), 'hari'], [Math.floor(t / 3600) % 24, 'jam'], [Math.floor(t / 60) % 60, 'mnt'], [t % 60, 'dtk']].map(([n, l]) => `<b>${dua(n)}<small>${l}</small></b>`).join('');
  }
  if (nyala !== null && nyala !== on) { gambarKilat(); gambarForm(); gambarRingkas() }
  nyala = on;
}
function status() {
  const j = +new Intl.DateTimeFormat('en-GB', {timeZone: 'Asia/Jakarta', hour: '2-digit', hourCycle: 'h23'}).format(new Date()), on = j >= TOKO.buka && j < TOKO.tutup;
  $('st1').textContent = on ? 'Sedang buka' : 'Sedang tutup';
  $('st2').textContent = on ? `Dibalas sampai pukul ${dua(TOKO.tutup)}.00 WIB` : `Dibalas mulai pukul ${dua(TOKO.buka)}.00 WIB`;
}

/* ---------- halaman produk ---------- */
function gambarForm() {
  const g = game(), v = idku();
  $('kepala').className = 'kepala ' + g.warna; $('p-cov').outerHTML = gambar(g).replace('<span', '<span id="p-cov"');
  $('p-nama').textContent = g.nama; $('p-oleh').textContent = g.oleh;
  $('id-j').textContent = g.voucher ? 'Tujuan pengiriman kode' : 'Masukkan data akun';
  $('id-k').textContent = g.voucher ? 'Voucher tidak butuh ID akun. ' + (g.tukar || '') : g.bantuan || 'Pastikan nomornya aktif dan sesuai operator.';
  $('kol').innerHTML = g.kol.map(k => `<div><label for="k-${k.id}">${esc(k.label)}</label>${k.jenis === 'pilih'
    ? `<select id="k-${k.id}" data-k="${k.id}"><option value="">Pilih ${esc(k.label)}</option>${k.contoh.split(',').map(o => `<option ${v[k.id] === o ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>`
    : `<input id="k-${k.id}" data-k="${k.id}" ${/angka|meter/.test(k.jenis) ? 'inputmode="numeric"' : k.jenis === 'hp' ? 'inputmode="tel"' : ''} autocomplete="off" maxlength="40" placeholder="${k.contoh ? 'Contoh: ' + esc(k.contoh) : 'Masukkan ' + esc(k.label)}" value="${esc(v[k.id] || '')}">`}</div>`).join('');
  const satu = (x, i) => { const f = kilat(g, x); return `<label class="op ${f ? 'kl' : ''}"><input type="radio" name="item" value="${i}" ${i === s.i ? 'checked' : ''}><span><b>${esc(x.nama)}</b><em>${rp(harga(g, x))}${f ? `<s>${rp(x.dasar)}</s>` : ''}</em></span></label>` };
  const grup = new Map();
  g.isi.forEach((x, i) => { const n = kilat(g, x) ? 'Flash sale' : x.grup; grup.set(n, (grup.get(n) || '') + satu(x, i)) });
  const urut = [...grup].sort((a, b) => (b[0] === 'Flash sale') - (a[0] === 'Flash sale'));
  $('nom').innerHTML = g.isi.length ? urut.map(([n, h]) => `${n ? `<h3 class="gr">${esc(n)}</h3>` : ''}<div class="nom">${h}</div>`).join('') : '<p>Produk ini sedang kosong. Tanyakan ke admin kapan tersedia lagi.</p>';
  $('qq').hidden = !g.isi.length; $('contoh').hidden = !TOKO.hargaContoh || !g.isi.length;
}
const YA = '<svg viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="11" fill="#8fe6ff"/><path d="M6 11.500l3.500 3.500L16 8" fill="none" stroke="#10122a" stroke-width="2.400"/></svg>', TIDAK = '<svg viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="9.500" fill="none" stroke="#ffb0c8" stroke-width="2" stroke-dasharray="4 3"/></svg>';
function gambarRingkas() {
  const g = game(), v = idku(), c = cek(), x = g.isi[s.i], m = METODE[s.p], k = kurang(), siap = !k.length;
  const akun = g.kol.map(o => (v[o.id] || '').trim()).filter(Boolean).join(' / ');
  $('ck').innerHTML = [['Game', g.nama, 1], ['ID', akun && !c.id ? akun : 'belum lengkap', !c.id], ['Item', x ? x.nama + (s.q > 1 ? ` × ${s.q}` : '') : 'belum dipilih', x], ['Bayar', m ? m.penuh : 'belum dipilih', m]]
    .map(([a, b, ok]) => `<li class="${ok ? '' : 'no'}">${ok ? YA : TIDAK}<span>${a}</span><b>${esc(b)}</b></li>`).join('');
  $('tot').textContent = $('bt').textContent = rp(total());
  $('bk').textContent = siap ? 'Siap dikirim' : 'Kurang: ' + k.map(z => ({id: 'ID', item: 'nominal', pay: 'pembayaran'})[z]).join(', ');
  $('qty').textContent = s.q; $('min').disabled = s.q < 2; $('plus').disabled = s.q > 9;
  $$('[data-pesan]').forEach(a => { a.setAttribute('aria-disabled', !siap) });
  $('info').textContent = !siap ? 'Lengkapi ID, nominal, dan pembayaran supaya bisa lanjut.' : 'ID dicek dulu, lalu WhatsApp terbuka dengan rincian pesanan ini.';
  $('jadi').hidden = !s.kirim;
}
const hapusErr = () => ['id', 'item', 'pay'].forEach(k => $('e-' + k).textContent = '');
const ubah = () => { if (s.kirim) { s.kirim = false; s.no = kodeBaru() } gambarRingkas() };
function bukaGame(id) { if (s.g !== id) { s.g = id; s.i = -1; s.q = 1; s.kirim = false; s.no = kodeBaru() } hapusErr(); gambarForm(); gambarRingkas() }

function klikPesan() {
  const k = kurang(), c = cek(); hapusErr();
  if (k.length) {
    k.forEach(z => $('e-' + z).textContent = c[z]);
    const t = $('l-' + k[0]); t.scrollIntoView({block: 'start'}); t.querySelector('input,select')?.focus({preventScroll: true}); return;
  }
  bukaCek();
}
function catat() {
  const g = game(), x = g.isi[s.i], r = simpan.ambil('vs-pesanan', []).filter(o => o.no !== s.no);
  r.unshift({no: s.no, t: Date.now(), game: g.nama, item: x.nama, q: s.q, bayar: METODE[s.p].penuh, total: total()});
  simpan.taruh('vs-pesanan', r.slice(0, 30)); simpan.taruh('loket-id', s.ids); simpan.taruh('loket-nama', s.nama);
  s.kirim = true; setTimeout(() => { $('dlg').close(); gambarRingkas() }, 300);
}

/* ---------- pengecekan ID saat dipesan ---------- */
let giliran = 0;
const kunciId = () => s.g + '|' + game().kol.map(k => (idku()[k.id] || '').trim()).join('|');
const cekIni = () => s.cek?.kunci === kunciId() ? s.cek : null;
async function tanyaServer() {
  try {
    const r = await fetch(TOKO.cekId, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({game: s.g, isian: idku()}), signal: AbortSignal.timeout?.(20000)});
    const d = await r.json(); return ['ada', 'tidak_ada', 'beda_region', 'tidak_didukung'].includes(d.status) ? d : {status: 'gangguan'};
  } catch { return {status: 'gangguan'} }
}
async function bukaCek(ulang) {
  const g = game(), jenis = g.kol[0].jenis, no = ++giliran; if (!$('dlg').open) $('dlg').showModal();
  if (jenis === 'hp') return isiDialog('nomor');
  if (jenis === 'meter') { s.cek = {nama: '', ...cekIni(), kunci: kunciId(), status: 'manual', label: 'Nama pelanggan PLN'}; return isiDialog('manual') }
  if (!ulang && cekIni()?.status === 'ada') return isiDialog('ada');
  isiDialog('cek');
  const lama = cekIni()?.nama || '', kunci = kunciId(), h = await tanyaServer();
  if (no !== giliran || !$('dlg').open) return;
  const manual = !['ada', 'tidak_ada', 'beda_region'].includes(h.status);
  s.cek = {kunci, status: manual ? 'manual' : h.status, nama: h.nama || (manual ? lama : ''), region: h.region, label: 'Nickname'};
  isiDialog(s.cek.status);
}
function isiDialog(t) {
  const g = game(), c = cekIni(), x = g.isi[s.i], akun = g.kol.map(k => esc((idku()[k.id] || '').trim())).join(' / ');
  const rinci = `<dl><dt>Game</dt><dd>${esc(g.nama)}</dd><dt>Item</dt><dd>${esc(x.nama)}${s.q > 1 ? ` × ${s.q}` : ''}</dd><dt>Bayar</dt><dd>${esc(METODE[s.p].penuh)}</dd><dt>Total</dt><dd>${rp(total())}</dd></dl>`;
  const lanjut = (l, siap = true) => `<a class="btn" id="lanjut" target="_blank" rel="noopener" ${siap ? `href="${esc(wa(pesan()))}"` : 'aria-disabled="true"'}>${l}</a>`, ubahId = '<button type="button" class="btn alt" data-tutup>Ubah ID</button>';
  const isi = {
    cek: `<h2 id="dlg-j">Mengecek ID</h2><p>Mencari akun ${esc(g.nama)} dengan ID ${akun}.</p><div class="jalan"></div>`,
    ada: () => `<h2 id="dlg-j">Apakah ini akunmu?</h2><div class="akun"><strong>${esc(c.nama)}</strong><span>${akun}</span></div>${rinci}<div class="aksi">${lanjut('Benar, lanjut ke WhatsApp')}${ubahId}</div>`,
    tidak_ada: `<h2 id="dlg-j">ID tidak ditemukan</h2><div class="akun x"><strong>${akun}</strong><span>${esc(g.nama)}</span></div><p style="margin:0 0 20px">Akun dengan ID ini tidak ada. Periksa lagi ${g.kol.map(k => esc(k.label)).join(' dan ')}, lalu pesan ulang.</p><div class="aksi"><button type="button" class="btn" data-tutup>Perbaiki ID</button><button type="button" class="btn alt" data-ulang>Cek sekali lagi</button></div>`,
    beda_region: () => { const z = {ID: 'ml', MY: 'mlmy', PH: 'mlph'}[c.region]; return `<h2 id="dlg-j">Region akunnya berbeda</h2><div class="akun x"><strong>${esc(c.nama)}</strong><span>${akun}, region ${esc(c.region)}</span></div><p style="margin:0 0 20px">Produk ini khusus ${esc(g.oleh.replace('Region', 'region'))}, jadi tidak bisa masuk ke akun ini.</p><div class="aksi">${z ? `<a class="btn" href="#topup-${z}" data-pindah="${z}">Buka ${esc(cariGame(z).nama)}</a>` : `<a class="btn" target="_blank" rel="noopener" href="${esc(wa(`Halo ${TOKO.nama}, akun Mobile Legends saya region ${c.region}. Apakah bisa top up?`))}">Tanya admin</a>`}${ubahId}</div>` },
    manual: () => `<h2 id="dlg-j">${c.label === 'Nickname' ? 'Apa nickname akunmu?' : 'Atas nama siapa meterannya?'}</h2><p>ID ${akun} belum bisa dicek otomatis. Tulis namanya supaya admin bisa mencocokkan sebelum kamu membayar.</p><label for="nick">${esc(c.label)}</label><input id="nick" maxlength="40" autocomplete="off" value="${esc(c.nama)}"><div style="height:18px"></div>${rinci}<div class="aksi">${lanjut('Lanjut ke WhatsApp', c.nama.trim().length > 1)}${ubahId}</div>`,
    nomor: () => `<h2 id="dlg-j">Nomornya sudah benar?</h2><div class="akun"><strong>${akun}</strong><span>${esc(g.kol[0].label)}</span></div>${rinci}<div class="aksi">${lanjut('Benar, lanjut ke WhatsApp')}<button type="button" class="btn alt" data-tutup>Ubah nomor</button></div>`
  }[t];
  $('dlg-i').innerHTML = typeof isi === 'function' ? isi() : isi;
  $('dlg-i').querySelector('#nick, #lanjut, [data-tutup]')?.focus();
}

/* ---------- cek transaksi ---------- */
const kartuPesanan = o => `<article class="box"><div><b>${esc(o.no)}</b><p>${esc(o.game)}, ${esc(o.item)}${o.q > 1 ? ' × ' + +o.q : ''}</p><p>${rp(+o.total)}, ${esc(o.bayar)}, ${new Date(o.t).toLocaleString('id-ID', {dateStyle: 'medium', timeStyle: 'short'})}</p></div><a class="btn alt" target="_blank" rel="noopener" href="${esc(wa(`Halo ${TOKO.nama}, saya mau tanya status pesanan ${o.no} (${o.game}, ${o.item}).`))}">Tanya status</a></article>`;
function gambarRiwayat() { const r = simpan.ambil('vs-pesanan', []); $('riw').innerHTML = r.length ? r.map(kartuPesanan).join('') : '<p>Belum ada pesanan. Pesanan yang kamu kirim lewat WhatsApp akan muncul di sini.</p>' }

/* ---------- kalkulator ---------- */
const KAL = {
  wr: {j: 'Win rate', s: 'Kemenangan beruntun yang dibutuhkan untuk mencapai target.', f: [['m', 'Total match saat ini', 500, 1, 99999], ['w', 'Win rate saat ini (%)', 52, 0, 100], ['t', 'Target win rate (%)', 60, 1, 99, [60, 65, 70, 75, 80]]],
    h: ({m, w, t}) => { const menang = m * w / 100; if (w >= t) return ['Target sudah tercapai', `Win rate kamu ${w}%, targetnya ${t}%.`]; const n = Math.ceil((t * m / 100 - menang) / (1 - t / 100) - 1e-9); return [`${n.toLocaleString('id-ID')} kemenangan`, `Menang berturut-turut tanpa kalah. Totalnya menjadi ${(m + n).toLocaleString('id-ID')} match.`] }},
  mw: {j: 'Magic Wheel', s: 'Perkiraan Diamonds sampai 200 Magic Power.', f: [['p', 'Magic Power saat ini', 50, 0, 200, [0, 50, 100, 150, 180]]],
    h: ({p}) => { const n = 200 - p; return [`${(Math.ceil(n / 5) * 270).toLocaleString('id-ID')} Diamonds`, `Kurang ${n} poin, dihitung dengan paket 5 putaran seharga 270 Diamonds. Cek harga putaran terbaru di dalam game.`] }},
  zo: {j: 'Zodiac Summon', s: 'Perkiraan Diamonds paling banyak sampai 100 Star Power.', f: [['p', 'Star Power saat ini', 25, 0, 100, [0, 25, 50, 75, 90]]],
    h: ({p}) => { const d = p < 90 ? Math.ceil((2000 - p * 20) * .85) : 2000 - p * 20; return [`${d.toLocaleString('id-ID')} Diamonds`, `Kurang ${100 - p} poin. Ini batas atas, bisa lebih sedikit kalau beruntung. Cek harga summon terbaru di dalam game.`] }}
};
function hitung() {
  const k = KAL[s.k], v = {}; let e = '';
  for (const [id, l, , a, b] of k.f) { const t = $('q-' + id).value.trim().replace(',', '.'), n = Number(t); if (t === '' || !(n >= a && n <= b)) e ||= `${l} harus antara ${a.toLocaleString('id-ID')} dan ${b.toLocaleString('id-ID')}.`; v[id] = n }
  if (e) { $('ko').innerHTML = `<p class="err" style="margin:0">${e}</p>`; return }
  const [a, b] = k.h(v); $('ko').innerHTML = `<strong>${a}</strong><p>${b}</p><a class="btn" href="#topup-ml">Top up Mobile Legends</a>`;
}
function gambarKal() {
  const k = KAL[s.k]; $('kj').textContent = k.j; $('ks2').textContent = k.s;
  $$('#ktab button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === s.k));
  $('kf').innerHTML = k.f.map(([id, l, d, , , c]) => `<div><label class="lb" for="q-${id}">${l}</label><input id="q-${id}" inputmode="decimal" autocomplete="off" value="${esc(s.kv[s.k + id] ?? d)}">${c ? `<div class="cep">${c.map(n => `<button type="button" data-q="${id}" data-n="${n}">${n}${id === 't' ? '%' : ''}</button>`).join('')}</div>` : ''}</div>`).join('');
  hitung();
}
function gambarHarga() { const g = cariGame(s.hg); $('hgp').value = s.hg; $('hgt').innerHTML = g.isi.length ? g.isi.map(x => `<tr><td>${esc(x.nama)}</td><td>${rp(harga(g, x))}</td></tr>`).join('') : '<tr><td colspan="2">Sedang kosong.</td></tr>' }

/* ---------- pindah halaman ---------- */
function rute(awal) {
  const h = location.hash.slice(1); let v = h || 'beranda';
  if (h.startsWith('topup-') && cariGame(h.slice(6))) { bukaGame(h.slice(6)); v = 'topup' }
  else if (h.startsWith('artikel-')) { const a = ARTIKEL.find(x => 'artikel-' + x.id === h); if (a) { $('baca').innerHTML = `<a href="#artikel">Semua artikel</a><h1>${a.judul}</h1>${a.isi}`; v = 'baca' } }
  if (!document.querySelector(`[data-v="${CSS.escape(v)}"]`)) v = 'beranda';
  $$('[data-v]').forEach(e => e.hidden = e.dataset.v !== v);
  document.body.classList.toggle('produk', v === 'topup');
  const n = {topup: 'beranda', baca: 'artikel'}[v] || v;
  $$('#nav a').forEach(a => a.hash === '#' + n ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (v === 'cek-transaksi') gambarRiwayat();
  $('hasil').hidden = true;
  if (v === 'beranda' && h === 'katalog') $('katalog').scrollIntoView(); else if (awal !== true) scrollTo(0, 0);
}

function mulai(d) {
  Object.assign(s, {ids: simpan.ambil('loket-id', {}), nama: simpan.ambil('loket-nama', '')}, d || {});
  if (!game()) s.g = KATALOG[0].id; if (!game().isi[s.i]) s.i = -1; if (!METODE[s.p]) s.p = -1; s.no ||= kodeBaru();
  $$('[data-toko]').forEach(e => e.textContent = TOKO.nama);
  $$('[data-jam]').forEach(e => e.textContent = `${dua(TOKO.buka)}.00–${dua(TOKO.tutup)}.00 WIB`);
  $$('[data-wa]').forEach(a => a.href = wa(a.dataset.wa));
  $('kontak').textContent = nomor ? `WhatsApp +62 ${nomor.slice(2).replace(/(\d{3})(\d{4})(\d+)/, '$1-$2-$3')}` : 'Nomor WhatsApp toko belum diisi.'; $('ke').textContent = nomor ? ` ke +${nomor}` : '';
  $('grid').innerHTML = [...Array(29)].map((_, i) => `<path d="M985 312L${985 + (i - 14) * 120} 440"/>`).join('') + [318, 328, 343, 365, 397].map(y => `<path d="M0 ${y}h1200"/>`).join('');
  $('tabs').innerHTML = [...new Set(KATALOG.map(g => g.jenis))].map(t => `<button type="button">${esc(t)}</button>`).join('');
  $('pil').innerHTML = PILIHAN.map(cariGame).filter(Boolean).map(g => `<a href="#topup-${g.id}">${gambar(g)}<span><b>${esc(g.nama)}</b><small>${esc(g.oleh)}</small></span></a>`).join('');
  $$('[data-art]').forEach(e => e.innerHTML = ARTIKEL.map(a => `<a href="#artikel-${a.id}">${gambar(a)}<div><h3>${a.judul}</h3><p>${a.ringkas}</p></div></a>`).join(''));
  $('ulasan').hidden = !ULASAN.length; $('ul').innerHTML = ULASAN.map(u => `<div class="box"><span>${'★'.repeat(u.bintang)}</span><p>${esc(u.isi)}</p><p class="ket">${esc(u.nama)}, ${esc(u.game)}</p></div>`).join('');
  let n = -1; $('byr').innerHTML = BAYAR.map(b => `<h3 class="gr">${esc(b.grup)}</h3><div class="byr">${b.isi.map(m => { n++; return `<label class="op"><input type="radio" name="pay" value="${n}" ${n === s.p ? 'checked' : ''}><span><b>${esc(m.nama)}</b>${m.biaya ? `<em>+${rp(m.biaya)}</em>` : ''}</span></label>` }).join('')}</div>`).join('');
  $('hgp').innerHTML = KATALOG.map(g => `<option value="${g.id}">${esc(g.nama)}</option>`).join('');
  $('nama').value = s.nama; $('cat').value = s.cat; $('promo').value = s.promo;
  gambarKatalog(); gambarKilat(); gambarForm(); gambarRingkas(); gambarKal(); gambarHarga(); status(); detik(); rute(true);
  setInterval(detik, 1000); setInterval(status, 60000);
}

/* ---------- kejadian ---------- */
addEventListener('hashchange', rute);
$('tabs').onclick = e => { if (e.target.matches('button')) { s.tab = e.target.textContent; s.semua = false; gambarKatalog() } };
$('lagi').onclick = () => { s.semua = true; gambarKatalog() };
$('ks').onclick = e => { const a = e.target.closest('[data-kilat]'); if (a) { bukaGame(a.hash.slice(7)); s.i = +a.dataset.kilat; gambarForm(); ubah() } };
$('kol').oninput = e => { idku()[e.target.dataset.k] = e.target.value; $('e-id').textContent = ''; ubah() };
$('nom').onchange = e => { s.i = +e.target.value; $('e-item').textContent = ''; ubah() };
$('byr').onchange = e => { s.p = +e.target.value; $('e-pay').textContent = ''; ubah() };
$('min').onclick = () => { s.q = Math.max(1, s.q - 1); ubah() }; $('plus').onclick = () => { s.q = Math.min(10, s.q + 1); ubah() };
for (const k of ['nama', 'cat', 'promo']) $(k).oninput = e => { s[k] = e.target.value; ubah() };
$$('[data-pesan]').forEach(a => a.onclick = klikPesan);
$('dlg').onclick = e => {
  if (e.target === $('dlg') || e.target.closest('[data-tutup]')) { $('dlg').close(); if (e.target !== $('dlg')) { $('l-id').scrollIntoView({block: 'start'}); $('l-id').querySelector('input,select')?.focus({preventScroll: true}) } }
  else if (e.target.closest('[data-ulang]')) bukaCek(true);
  else if (e.target.closest('[data-pindah]')) { s.ids[e.target.closest('[data-pindah]').dataset.pindah] = {...idku()}; $('dlg').close() }
  else if (e.target.closest('#lanjut')) { if ($('lanjut').hasAttribute('href')) catat(); else { e.preventDefault(); $('nick')?.focus() } }
};
$('dlg').oninput = e => { if (e.target.id !== 'nick') return; s.cek.nama = e.target.value.trim(); const l = $('lanjut'), siap = s.cek.nama.length > 1; if (siap) { l.href = wa(pesan()); l.removeAttribute('aria-disabled') } else { l.removeAttribute('href'); l.setAttribute('aria-disabled', 'true') } };
$('salin').onclick = async e => { const b = e.target; try { await navigator.clipboard.writeText(pesan()); b.textContent = 'Tersalin' } catch { b.textContent = 'Gagal menyalin' } setTimeout(() => b.textContent = 'Salin pesanan', 2000) };
$('baru').onclick = () => { s.i = -1; s.q = 1; s.p = -1; s.cat = s.promo = $('cat').value = $('promo').value = ''; $$('[name=pay]').forEach(x => x.checked = false); s.kirim = false; s.no = kodeBaru(); hapusErr(); gambarForm(); gambarRingkas(); scrollTo(0, 0) };

const cocok = () => { const q = $('cari').value.trim().toLowerCase(); const n = g => g.nama.toLowerCase(), u = g => n(g).startsWith(q) ? 0 : n(g).includes(' ' + q) ? 1 : 2; return q ? KATALOG.filter(g => (g.nama + ' ' + g.oleh + ' ' + g.jenis).toLowerCase().includes(q)).sort((a, b) => u(a) - u(b)) : [] };
$('cari').oninput = () => { const l = cocok(); $('hasil').hidden = !$('cari').value.trim(); $('hasil').innerHTML = l.length ? l.slice(0, 8).map(g => `<a href="#topup-${g.id}">${gambar(g)}<span><b>${esc(g.nama)}</b><small>${esc(g.oleh)}</small></span></a>`).join('') : '<p>Tidak ditemukan. Coba nama lain atau tanya admin.</p>' };
$('cari').onkeydown = e => { const l = cocok(); if (e.key === 'Enter' && l.length) { location.hash = 'topup-' + l[0].id; $('cari').value = ''; $('cari').blur() } if (e.key === 'Escape') $('hasil').hidden = true };
$('hasil').onclick = () => { $('cari').value = ''; $('hasil').hidden = true };
document.addEventListener('click', e => { if (!e.target.closest('.cari')) $('hasil').hidden = true });

$('fcek').onsubmit = e => {
  e.preventDefault(); const n = $('nocek').value.trim().toUpperCase(), o = simpan.ambil('vs-pesanan', []).find(x => x.no === n);
  $('hcek').innerHTML = !n ? 'Tulis nomor pesanannya dulu.' : o ? `Ditemukan: ${esc(o.game)}, ${esc(o.item)}, ${rp(+o.total)}. <a target="_blank" rel="noopener" href="${esc(wa(`Halo ${TOKO.nama}, saya mau tanya status pesanan ${n}.`))}">Tanya status ke admin</a>` : `Pesanan ini tidak tersimpan di perangkat ini. <a target="_blank" rel="noopener" href="${esc(wa(`Halo ${TOKO.nama}, saya mau tanya status pesanan ${n}.`))}">Tanya admin soal ${esc(n)}</a>`;
};
$('ktab').onclick = e => { if (e.target.dataset.k) { s.k = e.target.dataset.k; gambarKal() } };
$('kf').oninput = e => { s.kv[s.k + e.target.id.slice(2)] = e.target.value; hitung() };
$('kf').onclick = e => { const b = e.target.closest('[data-q]'); if (b) { $('q-' + b.dataset.q).value = b.dataset.n; s.kv[s.k + b.dataset.q] = b.dataset.n; hitung() } };
$('kf').onsubmit = e => e.preventDefault();
$('hgp').onchange = e => { s.hg = e.target.value; gambarHarga() };
const sl = $('slides'), geser = a => sl.scrollTo({left: a < 0 ? 0 : sl.scrollWidth, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth'});
$('sb').onclick = () => geser(-1); $('sn').onclick = () => geser(1);
sl.onkeydown = e => { if (e.key === 'ArrowRight') geser(1); if (e.key === 'ArrowLeft') geser(-1) };

const hot = window.claude?.hot; hot?.snapshot?.(() => s);
hot?.ready ? hot.ready(mulai) : mulai(hot?.data ?? {});
}
