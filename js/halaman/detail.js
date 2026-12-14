/* ==========================================================
   Logika layar Detail Karya (Galeri Karya STMM)
   ========================================================== */

// 1) Inisialisasi tombol bilah atas
pasangTombolKembali('tombol-kembali');
const tombolBagikanAtas = document.getElementById('tombol-bagikan-atas');
tombolBagikanAtas.innerHTML = ikon('bagikan', 22);

// 2) Baca parameter 'id' dari alamat URL (?id=...)
const idParam = ambilParameter('id');
const karya = idParam ? cariKarya(idParam) : null;
const wadahKonten = document.getElementById('konten-detail');

// 3) Penanganan bila ID tidak ada atau karya tidak ditemukan
if (!karya) {
  tombolBagikanAtas.style.display = 'none';
  document.title = 'Karya Tidak Ditemukan · Galeri Karya STMM';

  wadahKonten.innerHTML = `
    <div class="pesan-kosong">
      ${ikon('cari', 48, 1.6)}
      <strong>Karya Tidak Ditemukan</strong>
      <p class="teks-redup">Karya yang kamu cari tidak ada atau tautan kurang lengkap. Silakan kembali ke Beranda untuk melihat koleksi karya lainnya.</p>
      <a class="tombol tombol--utama" href="index.html" style="margin-top: 12px;">Kembali ke Beranda</a>
    </div>`;
} else {
  // 4) Ambil data kreator terkait
  const kreator = cariKreator(karya.kreatorId) || {
    id: karya.kreatorId,
    nama: 'Mahasiswa STMM',
    prodi: 'STMM Yogyakarta',
    angkatan: 2024
  };

  // Sesuaikan judul dokumen di peramban
  document.title = `${karya.judul} · Galeri Karya STMM`;

  // Hubungkan tombol bagikan di bilah atas
  tombolBagikanAtas.addEventListener('click', () => bagikanKarya(karya));

  // Tentukan link pemutar YouTube
  const linkYouTube = karya.youtubeId
    ? `https://www.youtube.com/watch?v=${karya.youtubeId}`
    : `https://www.youtube.com/results?search_query=${encodeURIComponent(karya.judul + ' STMM')}`;

  // Wadah pemutar media (video iframe atau thumbnail representatif)
  const blokPemutar = karya.youtubeId
    ? `
      <div class="pemutar-wadah">
        <iframe
          src="https://www.youtube-nocookie.com/embed/${aman(karya.youtubeId)}"
          title="${aman(karya.judul)}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen>
        </iframe>
      </div>`
    : `
      <div class="pemutar-wadah">
        ${karya.thumbnail ? `<img class="pemutar-wadah__poster" src="${aman(karya.thumbnail)}" alt="">` : ''}
        <span class="pemutar-wadah__putar">${IKON_PUTAR}</span>
        <p class="pemutar-wadah__keterangan">Video tersemat dari YouTube</p>
      </div>`;

  // Label kategori dan genre
  const labelKategori = karya.kategori === 'Film' ? 'Film Pendek' : karya.kategori;

  // Cari karya lain dari kreator yang sama
  const karyaLain = karyaMilik(kreator.id)
    .filter((k) => String(k.id) !== String(karya.id))
    .slice(0, 4);

  const blokKaryaLain = karyaLain.length > 0
    ? `
      <section class="bagian">
        <h2 class="judul-bagian">Karya Lain dari Kreator</h2>
        <div class="grid-2">
          ${karyaLain.map((k) => kartuKarya(k, { tampilkanKreator: false })).join('')}
        </div>
      </section>`
    : '';

  // Render keseluruhan tampilan detail
  wadahKonten.innerHTML = `
    <!-- 1. Pemutar Media -->
    ${blokPemutar}

    <!-- 2. Tag Kategori & Genre serta Judul -->
    <div class="detail-kepala">
      <div class="detail-tag">
        <span class="chip chip--kategori" style="${gayaKategori(karya.kategori)};height:32px;font-size:12px;">
          ${aman(labelKategori)}
        </span>
        ${karya.genre ? `
          <span class="chip chip--genre" style="height:32px;font-size:12px;">
            ${aman(karya.genre)}
          </span>` : ''}
      </div>
      <h2 class="detail-judul">${aman(karya.judul)}</h2>
    </div>

    <!-- 3. Kartu Kreator -->
    <div class="kartu-kreator">
      <a class="kartu-kreator__profil" href="kreator.html?id=${encodeURIComponent(kreator.id)}">
        <span class="kartu-kreator__avatar">${inisial(kreator.nama)}</span>
        <div class="kartu-kreator__teks">
          <span class="kartu-kreator__nama">${aman(kreator.nama)}</span>
          <span class="kartu-kreator__sub">${aman(kreator.prodi)} · Angkatan ${aman(kreator.angkatan)}</span>
        </div>
      </a>
      <a class="kartu-kreator__tautan" href="kreator.html?id=${encodeURIComponent(kreator.id)}">Profil</a>
    </div>

    <!-- 4. Sinopsis Karya -->
    <p class="detail-sinopsis">${aman(karya.sinopsis)}</p>

    <!-- 5. Metadata 3 Kolom -->
    <div class="metadata-grid">
      <div class="metadata-kotak">
        <span class="metadata-kotak__label">Tahun</span>
        <span class="metadata-kotak__nilai">${aman(karya.tahun)}</span>
      </div>
      <div class="metadata-kotak">
        <span class="metadata-kotak__label">${aman(KATEGORI[karya.kategori]?.satuan || 'Durasi')}</span>
        <span class="metadata-kotak__nilai">${aman(karya.durasi)}</span>
      </div>
      <div class="metadata-kotak">
        <span class="metadata-kotak__label">Mata Kuliah</span>
        <span class="metadata-kotak__nilai" title="${aman(karya.mataKuliah)}">${aman(karya.mataKuliah)}</span>
      </div>
    </div>

    <!-- 6. Tombol Aksi -->
    <div class="baris-aksi">
      <button type="button" class="tombol tombol--utama" id="tombol-bagikan-bawah">
        Bagikan Karya
      </button>
      <a class="tombol tombol--garis" href="${linkYouTube}" target="_blank" rel="noopener noreferrer">
        Buka di YouTube
      </a>
    </div>

    <!-- 7. Karya Lain dari Kreator -->
    ${blokKaryaLain}
  `;

  // Hubungkan tombol bagikan di dalam halaman
  const tombolBagikanBawah = document.getElementById('tombol-bagikan-bawah');
  if (tombolBagikanBawah) {
    tombolBagikanBawah.addEventListener('click', () => bagikanKarya(karya));
  }
}
