/* ==========================================================
   Logika layar Cari Karya (Galeri Karya STMM)
   ========================================================== */

// 1) Inisialisasi ikon pencarian di bilah input
document.getElementById('ikon-cari-wadah').innerHTML = ikon('cari', 20);

const inputCari = document.getElementById('input-cari');
const wadahFilter = document.getElementById('filter-kategori-cari');
const labelHasil = document.getElementById('label-hasil');
const wadahHasil = document.getElementById('daftar-hasil');

// 2) Baca parameter awal dari URL jika ada (?q=... atau ?k=...)
const qParam = ambilParameter('q') || '';
const kParam = ambilParameter('k') || '';

if (qParam) {
  inputCari.value = qParam;
}

let kategoriAktif = DAFTAR_KATEGORI.find(
  (kat) => kat.toLowerCase() === kParam.toLowerCase()
) || null;

// 3) Render deret chip kategori
function renderChips() {
  wadahFilter.innerHTML = DAFTAR_KATEGORI.map((kat) => {
    const isAktif = kategoriAktif && kat.toLowerCase() === kategoriAktif.toLowerCase();
    return `
      <button
        type="button"
        class="chip"
        data-kategori="${kat}"
        aria-pressed="${Boolean(isAktif)}">
        ${kat}
      </button>`;
  }).join('');
}

// 4) Filter dan pencarian data karya
function cariData() {
  const kataKunci = inputCari.value.trim().toLowerCase();

  const hasil = KARYA.filter((karya) => {
    // Saring berdasarkan kategori aktif jika dipilih
    if (kategoriAktif && karya.kategori.toLowerCase() !== kategoriAktif.toLowerCase()) {
      return false;
    }

    // Saring berdasarkan kata kunci pada judul atau nama kreator
    if (kataKunci) {
      const kreator = cariKreator(karya.kreatorId);
      const cocokJudul = karya.judul.toLowerCase().includes(kataKunci);
      const cocokKreator = kreator && kreator.nama.toLowerCase().includes(kataKunci);
      return cocokJudul || cocokKreator;
    }

    return true;
  });

  // Urutkan karya terbaru
  hasil.sort((a, b) => (b.tahun - a.tahun) || (b.id - a.id));

  // Perbarui label bagian
  if (kataKunci || kategoriAktif) {
    labelHasil.textContent = `Hasil pencarian (${hasil.length})`;
  } else {
    labelHasil.textContent = 'Karya terbaru';
  }

  // Render daftar baris
  if (hasil.length === 0) {
    wadahHasil.innerHTML = `
      <div class="pesan-kosong">
        ${ikon('cari', 44, 1.6)}
        <strong>Karya Tidak Ditemukan</strong>
        <p class="teks-redup">Tidak ada karya yang cocok dengan kata kunci atau filter pencarian.</p>
      </div>`;
  } else {
    wadahHasil.innerHTML = hasil.map((karya) => {
      const kreator = cariKreator(karya.kreatorId);
      const namaKreator = kreator ? kreator.nama : 'Mahasiswa STMM';
      const isiThumb = gambarKarya(karya)
        ? `<img src="${aman(gambarKarya(karya))}" alt="">`
        : ikon(karya.kategori, 26, 1.8);

      return `
        <a class="item-baris" href="detail.html?id=${karya.id}">
          <div class="item-baris__thumb" style="${gayaKategori(karya.kategori)}">
            ${isiThumb}
          </div>
          <div class="item-baris__info">
            <span class="item-baris__judul">${aman(karya.judul)}</span>
            <span class="item-baris__sub">${aman(namaKreator)} · ${aman(karya.kategori)}</span>
          </div>
        </a>`;
    }).join('');
  }
}

// 5) Event Listeners
inputCari.addEventListener('input', cariData);

wadahFilter.addEventListener('click', (e) => {
  const btn = e.target.closest('.chip');
  if (!btn) return;
  const kat = btn.dataset.kategori;

  // Toggle kategori aktif
  if (kategoriAktif === kat) {
    kategoriAktif = null;
  } else {
    kategoriAktif = kat;
  }

  renderChips();
  cariData();
});

// Render awal saat halaman dimuat
renderChips();
cariData();
