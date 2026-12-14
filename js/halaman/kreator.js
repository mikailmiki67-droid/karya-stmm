/* ==========================================================
   Logika layar Profil Kreator (Galeri Karya STMM)
   ========================================================== */

// 1) Baca parameter 'id' dari alamat URL (?id=...)
const idParam = ambilParameter('id');
const kreator = idParam ? cariKreator(idParam) : null;

const wadahHero = document.getElementById('kreator-hero');
const wadahKonten = document.getElementById('konten-kreator');

// 2) Penanganan jika kreator tidak ditemukan / parameter kosong
if (!kreator) {
  document.title = 'Kreator Tidak Ditemukan · Galeri Karya STMM';

  wadahHero.innerHTML = `
    <header class="bilah-atas bilah-atas--tengah">
      <a class="ikon-tombol" id="tombol-kembali" href="index.html" aria-label="Kembali ke Beranda"></a>
      <h1 class="bilah-atas__judul">Profil Kreator</h1>
      <div style="width:44px;" aria-hidden="true"></div>
    </header>`;

  wadahKonten.innerHTML = `
    <div class="pesan-kosong">
      ${ikon('tentang', 48, 1.6)}
      <strong>Kreator Tidak Ditemukan</strong>
      <p class="teks-redup">Profil kreator yang kamu cari tidak ada atau tautan kurang lengkap.</p>
      <a class="tombol tombol--utama" href="index.html" style="margin-top: 12px;">Kembali ke Beranda</a>
    </div>`;

  pasangTombolKembali('tombol-kembali');
} else {
  // 3) Hitung statistik karya kreator
  const karyaKreator = karyaMilik(kreator.id);
  const jumlahKarya = karyaKreator.length;
  const jumlahKategori = new Set(karyaKreator.map((k) => k.kategori)).size;
  const tahunBergabung = kreator.angkatan;

  // Sesuaikan judul halaman di peramban
  document.title = `${kreator.nama} · Profil Kreator`;

  // 4) Render area Hero atas
  wadahHero.innerHTML = `
    <div class="kreator-hero">
      <div class="kreator-hero__bilah-atas">
        <a class="ikon-tombol" id="tombol-kembali" href="index.html" aria-label="Kembali"></a>
        <h1 class="kreator-hero__judul-layar">Profil Kreator</h1>
        <div class="kreator-hero__spasi" aria-hidden="true"></div>
      </div>
      <div class="kreator-avatar-besar">${inisial(kreator.nama)}</div>
      <h2 class="kreator-hero__nama">${aman(kreator.nama)}</h2>
      <p class="kreator-hero__sub">${aman(kreator.prodi)} · Angkatan ${aman(kreator.angkatan)}</p>
    </div>`;

  pasangTombolKembali('tombol-kembali');

  // 5) Render isi konten: 3 kartu statistik, bio, dan daftar karya
  wadahKonten.innerHTML = `
    <!-- 3 Kartu Statistik Mengambang -->
    <div class="kreator-stat-bar">
      <div class="kreator-stat-card">
        <span class="kreator-stat-card__angka">${jumlahKarya}</span>
        <span class="kreator-stat-card__label">Karya</span>
      </div>
      <div class="kreator-stat-card">
        <span class="kreator-stat-card__angka">${jumlahKategori}</span>
        <span class="kreator-stat-card__label">Kategori</span>
      </div>
      <div class="kreator-stat-card">
        <span class="kreator-stat-card__angka">${tahunBergabung}</span>
        <span class="kreator-stat-card__label">Bergabung</span>
      </div>
    </div>

    <!-- Bagian Tentang Kreator -->
    <section class="bagian" style="margin-top: var(--jarak-2);">
      <h2 class="judul-bagian">Tentang Kreator</h2>
      <p class="teks-isi">${aman(kreator.bio)}</p>
    </section>

    <!-- Bagian Daftar Karya -->
    <section class="bagian">
      <h2 class="judul-bagian">Karya</h2>
      <div class="grid-2">
        ${karyaKreator.length > 0
          ? karyaKreator.map((k) => kartuKarya(k, { tampilkanKreator: false })).join('')
          : '<p class="teks-redup">Belum ada karya yang diunggah.</p>'}
      </div>
    </section>
  `;
}
