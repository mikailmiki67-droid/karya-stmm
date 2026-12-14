/* ==========================================================
   SUMBER DATA — Google Spreadsheet milikmu
   Tempel dua link CSV dari spreadsheet-mu di bawah ini, lalu Save.
   (Google Spreadsheet → File → Bagikan → Publikasikan ke web
    → pilih tab KARYA / KREATOR → Nilai yang dipisahkan koma (.csv))

   Catatan: data spreadsheet hanya terbaca saat galeri dibuka
   dari GitHub Pages (https://…github.io/…). Jika index.html
   dibuka langsung dari folder di komputer, yang tampil data contoh.

   Jika link kosong atau gagal dibaca, aplikasi memakai data
   contoh (DUMMY) di js/data.js.
   ========================================================== */

const SUMBER_DATA = {
  karya:   'https://docs.google.com/spreadsheets/d/e/2PACX-1vQrho74Ehnigo8iNKmy3xJ_4sNB9v-cCET7ATCxL_R689Rigm8eQUsoSEpNNtVCyRWY4lFCG0o2HV4Z/pub?gid=2125407581&single=true&output=csv',   // ← link CSV tab KARYA
  kreator: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQrho74Ehnigo8iNKmy3xJ_4sNB9v-cCET7ATCxL_R689Rigm8eQUsoSEpNNtVCyRWY4lFCG0o2HV4Z/pub?gid=100105409&single=true&output=csv',   // ← link CSV tab KREATOR
  tampilkanDummy: true   // false = sembunyikan baris berstatus DUMMY
};

/* ---------------- Di bawah ini tidak perlu diubah ---------------- */

// Membaca teks CSV menjadi daftar baris (mendukung koma & enter di dalam tanda kutip)
function bacaCSV(teks) {
  const baris = []; let kolom = []; let isi = ''; let dalamKutip = false;
  teks = teks.replace(/^﻿/, '');
  for (let i = 0; i < teks.length; i++) {
    const c = teks[i];
    if (dalamKutip) {
      if (c === '"' && teks[i + 1] === '"') { isi += '"'; i++; }
      else if (c === '"') dalamKutip = false;
      else isi += c;
    } else if (c === '"') dalamKutip = true;
    else if (c === ',') { kolom.push(isi); isi = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && teks[i + 1] === '\n') i++;
      kolom.push(isi); baris.push(kolom); kolom = []; isi = '';
    } else isi += c;
  }
  if (isi !== '' || kolom.length) { kolom.push(isi); baris.push(kolom); }
  const judul = (baris.shift() || []).map((j) => j.trim().toLowerCase().replace(/\s+/g, ''));
  return baris.map((b) => Object.fromEntries(judul.map((j, i) => [j, (b[i] || '').trim()])));
}

// "Raka Pratama" → "raka-pratama"
function jadikanId(nama) {
  return String(nama || '').toLowerCase().trim()
    .replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-');
}

// Menerima link YouTube apa pun (atau kodenya saja) → 11 karakter youtubeId
function ambilYoutubeId(teks) {
  const t = String(teks || '').trim();
  if (/^[\w-]{11}$/.test(t)) return t;
  const m = t.match(/(?:v=|youtu\.be\/|shorts\/|embed\/|live\/)([\w-]{11})/);
  return m ? m[1] : '';
}

// "film" → "Film" (mengikuti nama kategori di app.js)
function rapikanKategori(teks) {
  return DAFTAR_KATEGORI.find((k) => k.toLowerCase() === String(teks).trim().toLowerCase()) || 'Film';
}

// Google Sheets kadang mengubah "14:20" menjadi "14:20:00"
function rapikanDurasi(teks) {
  return String(teks || '').replace(/^(\d{1,2}:\d{2}):00$/, '$1');
}

async function ambilCSV(url) {
  url = String(url).trim();   // buang spasi yang ikut tersalin
  const pemisah = url.includes('?') ? '&' : '?';
  const res = await fetch(`${url}${pemisah}t=${Date.now()}`, { cache: 'no-store' });
  if (!res.ok) throw new Error(`Gagal membaca spreadsheet (${res.status})`);
  return bacaCSV(await res.text());
}

async function muatDataSpreadsheet() {
  if (!String(SUMBER_DATA.karya).trim() || !String(SUMBER_DATA.kreator).trim()) {
    console.info('Link spreadsheet belum diisi: memakai data contoh di js/data.js');
    return;
  }
  if (location.protocol === 'file:') {
    console.info('Dibuka dari file lokal: data spreadsheet hanya terbaca di GitHub Pages. Memakai data contoh.');
    const beriTahu = () => tampilkanToast('Data contoh. Spreadsheet terbaca setelah tayang di GitHub Pages');
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', beriTahu);
    else beriTahu();
    return;
  }
  try {
    const [barisKarya, barisKreator] = await Promise.all([ambilCSV(SUMBER_DATA.karya), ambilCSV(SUMBER_DATA.kreator)]);
    const bolehTampil = (r) => SUMBER_DATA.tampilkanDummy || String(r.status).toUpperCase() !== 'DUMMY';

    const kreatorBaru = barisKreator.filter((r) => r.nama && bolehTampil(r)).map((r) => ({
      id: jadikanId(r.nama), nama: r.nama, prodi: r.prodi || '',
      angkatan: r.angkatan || '', bio: r.bio || '', status: r.status || ''
    }));

    const karyaBaru = barisKarya.filter((r) => r.judul && bolehTampil(r)).map((r, i) => ({
      id: /^\d+$/.test(r.id) ? Number(r.id) : i + 1,
      judul: r.judul, kategori: rapikanKategori(r.kategori), genre: r.genre || '',
      kreatorId: jadikanId(r.kreator), tahun: Number(r.tahun) || r.tahun || '',
      durasi: rapikanDurasi(r.durasi), mataKuliah: r.matakuliah || '', sinopsis: r.sinopsis || '',
      youtubeId: ambilYoutubeId(r.youtube || r.youtubeid), thumbnail: r.thumbnail || '',
      unggulan: /^(ya|true|1)$/i.test(r.unggulan), status: r.status || ''
    }));

    if (!karyaBaru.length) throw new Error('Tab KARYA masih kosong');

    // Kreator yang dipakai di KARYA tapi belum ada di tab KREATOR
    karyaBaru.forEach((k) => {
      if (k.kreatorId && !kreatorBaru.some((kr) => kr.id === k.kreatorId)) {
        const r = barisKarya.find((b) => jadikanId(b.kreator) === k.kreatorId);
        kreatorBaru.push({ id: k.kreatorId, nama: r.kreator, prodi: '', angkatan: '', bio: '' });
      }
    });

    KARYA.splice(0, KARYA.length, ...karyaBaru);
    KREATOR.splice(0, KREATOR.length, ...kreatorBaru);
    console.info(`Data dari spreadsheet: ${KARYA.length} karya, ${KREATOR.length} kreator`);
  } catch (err) {
    console.warn(err);
    const beriTahu = () => tampilkanToast('Spreadsheet gagal dibaca: memakai data contoh');
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', beriTahu);
    else beriTahu();
  }
}

const DATA_SIAP = muatDataSpreadsheet();

// Menjalankan skrip layar setelah data siap
function muatHalaman(src) {
  DATA_SIAP.finally(() => {
    const s = document.createElement('script');
    s.src = src;
    document.body.appendChild(s);
  });
}
