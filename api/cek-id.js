/* Pengecek ID game. Berjalan di server supaya kunci API tidak terlihat pembeli.

   Vercel  : simpan file ini di folder api/, lalu isi Environment Variable NEFERBYTE_KEY.
   Express : app.post('/api/cek-id', express.json(), require('./api/cek-id'));

   Jawaban : {status:'ada', nama} | {status:'beda_region', nama, region} | {status:'tidak_ada'}
             {status:'tidak_didukung'} | {status:'gangguan'}
   Dokumentasi layanan: https://docs.neferbyte.com/                                        */

const DASAR = process.env.CEK_ID_URL || 'https://igc.neferbyte.com/v1';

const angka = v => /^\d{3,20}$/.test(v || '');
const id = nama => i => angka(i.uid) && [nama, i.uid];
const idServer = nama => i => angka(i.uid) && /^\d{1,6}$/.test(i.zone || '') && [nama, i.uid, i.zone];

// kode produk di katalog.js -> alamat di layanan pengecekan
const GAME = {
  ml: idServer('mobile-legends'), mlmy: idServer('mobile-legends'), mlph: idServer('mobile-legends'), mcgg: idServer('mcgg'),
  ff: id('free-fire'), ffmax: id('free-fire'), pubgm: id('pubgm-global'), codm: id('cod-mobile'), hok: id('hok'),
  aov: id('arena-of-valor'), bs: id('blood-strike'), msa: id('metal-slug'), sd: id('speed-drifters'),
  df: id('dfm-garena'), undawn: id('undawn-garena'),
  val: i => { const m = /^(.{2,20})#(.{2,8})$/.exec(i.uid || ''); return m && ['valorant', m[1].trim(), m[2].trim()] }
};
const REGION = {ml: 'ID', mlmy: 'MY', mlph: 'PH'};   // Diamonds tiap region dijual terpisah

const cache = new Map(), tamu = new Map();
const bersih = v => String(v).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, 60);

function terlaluSering(ip) {                         // paling banyak 15 pengecekan per menit per alamat
  const kini = Date.now(), t = (tamu.get(ip) || []).filter(x => kini - x < 60000);
  t.push(kini); tamu.set(ip, t);
  if (tamu.size > 5000) tamu.clear();
  return t.length > 15;
}

async function tanya(jalur, kunci) {
  const r = await fetch(DASAR + '/' + jalur.map(encodeURIComponent).join('/'), {headers: {'x-api-key': kunci}, signal: AbortSignal.timeout(8000)});
  if (r.status === 204) return {status: 'gangguan'};
  const d = await r.json();
  if (d.msg === 'id_found' && d.data && d.data.username) return {status: 'ada', nama: bersih(d.data.username), region: bersih(d.data.region || '')};
  if (d.msg === 'id_not_found') return {status: 'tidak_ada'};
  console.error('cek-id:', r.status, d.msg);          // invalid_api_key, daily_limit_reached, no_content, dll.
  return {status: 'gangguan'};
}

module.exports = async (req, res) => {
  const jawab = (kode, isi) => { res.statusCode = kode; res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.setHeader('Cache-Control', 'no-store'); res.end(JSON.stringify(isi)) };
  if (req.method !== 'POST') return jawab(405, {status: 'gangguan'});
  let b; try { b = (typeof req.body === 'string' ? JSON.parse(req.body) : req.body) || {} } catch { return jawab(400, {status: 'gangguan'}) }
  const game = String(b.game);
  if (!Object.hasOwn(GAME, game)) return jawab(200, {status: 'tidak_didukung'});

  const isi = {}; for (const k of ['uid', 'zone']) isi[k] = String((b.isian || {})[k] || '').trim().slice(0, 40);
  const jalur = GAME[game](isi);
  if (!jalur) return jawab(200, {status: 'tidak_ada'});

  const kunci = (process.env.NEFERBYTE_KEY || '').trim();
  if (!/^[\x21-\x7e]+$/.test(kunci)) { console.error('cek-id: NEFERBYTE_KEY kosong atau terpotong. Salin kunci lengkap dari dashboard.'); return jawab(503, {status: 'gangguan'}) }
  if (terlaluSering(String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '').split(',')[0])) return jawab(429, {status: 'gangguan'});

  try {
    const nama = jalur.join('/'), lama = cache.get(nama);
    let h = lama && Date.now() < lama.sampai ? lama.isi : null;
    if (!h) {
      h = await tanya(jalur, kunci);
      if (cache.size > 2000) cache.clear();
      if (h.status !== 'gangguan') cache.set(nama, {sampai: Date.now() + (h.status === 'ada' ? 600000 : 60000), isi: h});
    }
    if (h.status !== 'ada') return jawab(200, h);
    if (REGION[game] && h.region && h.region.toUpperCase() !== REGION[game]) return jawab(200, {status: 'beda_region', nama: h.nama, region: h.region.toUpperCase()});
    return jawab(200, {status: 'ada', nama: h.nama});
  } catch (e) { console.error('cek-id:', e.message); return jawab(502, {status: 'gangguan'}) }
};
