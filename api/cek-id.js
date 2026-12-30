/* Pengecek ID game. Berjalan di server supaya kunci API tidak terlihat pembeli.

   Vercel  : simpan file ini di folder api/, lalu isi Environment Variable NEFERBYTE_KEY.
   Express : app.post('/api/cek-id', express.json(), require('./api/cek-id'));

   Jawaban : {status:'ada', nama} | {status:'tidak_ada'} | {status:'tidak_didukung'} | {status:'gangguan'}
   Dokumentasi layanan: https://neferbyte.com/docs/                                        */

const DASAR = process.env.CEK_ID_URL || 'https://api.neferbyte.com/game-id-checker';
const JEDA = Number(process.env.CEK_ID_JEDA || 2500);

const id = nama => i => angka(i.uid) && [nama, i.uid];
const angka = v => /^\d{3,20}$/.test(v || '');
const mlbb = i => angka(i.uid) && /^\d{1,6}$/.test(i.zone || '') && ['mobile-legends', i.uid, i.zone];

// kode produk di katalog.js -> alamat di layanan pengecekan
const GAME = {
  ml: mlbb, mlmy: mlbb, mlph: mlbb,
  ff: id('free-fire'), ffmax: id('free-fire'), pubgm: id('pubgm-global'), mcgg: id('mcgg'),
  codm: id('cod-mobile'), hok: id('honor-of-kings'), aov: id('arena-of-valor'), bs: id('blood-strike'),
  la: id('lifeafter'), msa: id('metal-slug'), ace: id('ace-racer'), sd: id('speed-drifters'), df: id('dfm-garena'),
  val: i => { const m = /^(.{2,20})#(.{2,8})$/.exec(i.uid || ''); return m && ['valorant', m[1].trim(), m[2].trim()] }
};

const cache = new Map(), tamu = new Map();
const tunggu = ms => new Promise(r => setTimeout(r, ms));

function terlaluSering(ip) {                       // paling banyak 15 pengecekan per menit per alamat
  const kini = Date.now(), t = (tamu.get(ip) || []).filter(x => kini - x < 60000);
  t.push(kini); tamu.set(ip, t);
  if (tamu.size > 5000) tamu.clear();
  return t.length > 15;
}

async function tanya(jalur) {
  const r = await fetch(DASAR + '/' + jalur.map(encodeURIComponent).join('/'), {
    headers: {'x-api-key': process.env.NEFERBYTE_KEY}, signal: AbortSignal.timeout(8000)
  });
  const d = await r.json();
  if (d.success === true && d.data && d.data.username) return {status: 'ada', nama: String(d.data.username).replace(/[\u0000-\u001f]/g, ' ').slice(0, 60)};
  if (/can.?t find a username/i.test(d.msg || '')) return {status: 'tidak_ada'};
  console.error('cek-id:', r.status, d.msg);        // kuota habis, kunci salah, pemeliharaan, dll.
  return {status: 'gangguan'};
}

module.exports = async (req, res) => {
  const jawab = (kode, isi) => { res.statusCode = kode; res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.setHeader('Cache-Control', 'no-store'); res.end(JSON.stringify(isi)) };
  if (req.method !== 'POST') return jawab(405, {status: 'gangguan'});
  let b; try { b = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {} } catch { return jawab(400, {status: 'gangguan'}) }
  if (!Object.hasOwn(GAME, String(b.game))) return jawab(200, {status: 'tidak_didukung'});

  const isi = {}; for (const k of ['uid', 'zone']) isi[k] = String((b.isian || {})[k] || '').trim().slice(0, 40);
  const jalur = GAME[b.game](isi);
  if (!jalur) return jawab(200, {status: 'tidak_ada'});
  if (!process.env.NEFERBYTE_KEY) return jawab(503, {status: 'gangguan'});
  if (terlaluSering(String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '').split(',')[0])) return jawab(429, {status: 'gangguan'});

  const kunci = jalur.join('/'), lama = cache.get(kunci);
  if (lama && Date.now() - lama.t < 600000) return jawab(200, lama.isi);
  try {
    let h = await tanya(jalur);
    // Pesan "tidak ditemukan" juga muncul saat layanannya sibuk, jadi dicoba sekali lagi.
    if (h.status === 'tidak_ada') { await tunggu(JEDA); h = await tanya(jalur) }
    if (h.status === 'ada') { if (cache.size > 2000) cache.clear(); cache.set(kunci, {t: Date.now(), isi: h}) }
    return jawab(200, h);
  } catch (e) { console.error('cek-id:', e.message); return jawab(502, {status: 'gangguan'}) }
};
