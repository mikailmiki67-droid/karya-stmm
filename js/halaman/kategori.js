/* ==========================================================
   Logika layar Kategori (Galeri Karya STMM)
   ========================================================== */

// 1) Daftar opsi kategori: Semua + daftar kategori standar
const DAFTAR_PILIHAN = ['Semua', ...DAFTAR_KATEGORI];

// 2) Baca kategori awal dari parameter URL (?k=...)
const paramK = ambilParameter('k');
let kategoriAktif = DAFTAR_PILIHAN.find(
  (p) => p.toLowerCase() === (paramK || '').toLowerCase()
) || 'Semua';

// 3) Fungsi rendering deret chip filter
function renderChips() {
  const wadahChip = document.getElementById('filter-kategori');
  wadahChip.innerHTML = DAFTAR_PILIHAN.map((kat) => {
    const isAktif = kat.toLowerCase() === kategoriAktif.toLowerCase();
    return `
      <button
        type="button"
        class="chip"
        data-kategori="${kat}"
        aria-pressed="${isAktif}">
        ${kat}
      </button>`;
  }).join('');
}

// 4) Pengambilan data tersaring & terurut
function ambilKaryaTersaring() {
  let hasil = KARYA.slice();

  // Saring berdasarkan kategori bila bukan 'Semua'
  if (kategoriAktif !== 'Semua') {
    hasil = hasil.filter(
      (k) => k.kategori.toLowerCase() === kategoriAktif.toLowerCase()
    );
  }

  // Urutkan karya
  const urutan = document.getElementById('pilih-urutan').value;
  if (urutan === 'terbaru') {
    hasil.sort((a, b) => (b.tahun - a.tahun) || (b.id - a.id));
  } else if (urutan === 'terlama') {
    hasil.sort((a, b) => (a.tahun - b.tahun) || (a.id - b.id));
  } else if (urutan === 'judul') {
    hasil.sort((a, b) => a.judul.localeCompare(b.judul, 'id'));
  }

  return hasil;
}

// 5) Render keseluruhan halaman
function render() {
  renderChips();
  const karyaTersaring = ambilKaryaTersaring();

  // Update teks info jumlah karya
  const infoKategori = document.getElementById('info-kategori');
  const labelInfo = kategoriAktif === 'Semua'
    ? `${karyaTersaring.length} karya`
    : `${karyaTersaring.length} karya · ${kategoriAktif}`;
  infoKategori.textContent = labelInfo;

  // Render grid kartu karya memakai komponen bawaan kartuKarya()
  const gridKarya = document.getElementById('grid-karya');
  if (karyaTersaring.length === 0) {
    gridKarya.innerHTML = `
      <div class="pesan-kosong" style="grid-column: 1 / -1;">
        ${ikon('kategori', 40, 1.6)}
        <strong>Belum Ada Karya</strong>
        <p class="teks-redup">Belum ada karya dalam kategori ${aman(kategoriAktif)}.</p>
      </div>`;
  } else {
    gridKarya.innerHTML = karyaTersaring.map((k) => kartuKarya(k)).join('');
  }
}

// 6) Mengubah kategori aktif dan menyelaraskan parameter URL
function setKategori(kat, updateUrl = true) {
  kategoriAktif = kat;
  if (updateUrl) {
    const url = new URL(window.location.href);
    if (kat === 'Semua') {
      url.searchParams.delete('k');
    } else {
      url.searchParams.set('k', kat);
    }
    window.history.pushState({ k: kat }, '', url.toString());
  }
  render();
}

// 7) Event Listener pada klik chip filter
document.getElementById('filter-kategori').addEventListener('click', (e) => {
  const btn = e.target.closest('.chip');
  if (!btn) return;
  const kat = btn.dataset.kategori;
  if (kat && kat !== kategoriAktif) {
    setKategori(kat);
  }
});

// 8) Event Listener pada perubahan opsi urutan
document.getElementById('pilih-urutan').addEventListener('change', () => {
  render();
});

// 9) Sinkronisasi saat tombol browser Back / Forward ditekan
window.addEventListener('popstate', () => {
  const k = ambilParameter('k');
  kategoriAktif = DAFTAR_PILIHAN.find(
    (p) => p.toLowerCase() === (k || '').toLowerCase()
  ) || 'Semua';
  render();
});

// Jalankan render awal saat halaman dimuat
render();
