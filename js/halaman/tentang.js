/* ==========================================================
   Logika layar Tentang (Galeri Karya STMM)
   ========================================================== */

// 1) Pasang ikon panah pada daftar menu
document.querySelectorAll('.menu-item__ikon').forEach((el) => {
  el.innerHTML = ikon('panah', 18, 2);
});

// 2) Event listener tombol Ajukan Karya
const tombolAjukan = document.getElementById('tombol-ajukan');
if (tombolAjukan) {
  tombolAjukan.addEventListener('click', () => {
    tampilkanToast('Membuka formulir pengajuan...');
    setTimeout(() => {
      window.location.href = 'mailto:galeri@stmm.ac.id?subject=Pengajuan%20Karya%20Galeri%20STMM';
    }, 400);
  });
}

// 3) Penanganan klik pada menu informasi
const pesanMenu = {
  kebijakan: 'Hak cipta setiap karya tetap milik kreator mahasiswa STMM.',
  tim: 'Dikembangkan oleh mahasiswa mata kuliah Mobile Computing STMM.',
  kontak: 'Hubungi: galeri@stmm.ac.id · MMTC / STMM Yogyakarta'
};

document.getElementById('menu-tentang').addEventListener('click', (e) => {
  const btn = e.target.closest('.menu-item');
  if (!btn) return;
  const aksi = btn.dataset.aksi;
  if (pesanMenu[aksi]) {
    tampilkanToast(pesanMenu[aksi]);
  }
});
