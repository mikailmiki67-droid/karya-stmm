# Paket Lengkap · Galeri Karya STMM

Aplikasi Galeri Karya STMM yang **keenam layarnya sudah jadi**: Beranda, Kategori, Detail Karya,
Profil Kreator, Cari, dan Tentang. Paket ini menjadi titik awal yang sama untuk semua mahasiswa.

> Data diambil dari Google Spreadsheet milikmu. Isi `js/data.js` hanya data contoh (DUMMY) cadangan.

## Isi paket

```
index.html        ← Beranda
kategori.html     ← Kategori        (kategori.html?k=Film)
detail.html       ← Detail Karya    (detail.html?id=1)
kreator.html      ← Profil Kreator  (kreator.html?id=raka-pratama)
cari.html         ← Cari Karya      (cari.html?q=senja)
tentang.html      ← Tentang
css/tokens.css    ← design token (warna, ukuran, jarak)
css/style.css     ← komponen bersama
css/halaman/      ← gaya khusus tiap layar
js/data.js        ← data contoh (cadangan)
js/sumber-data.js ← link Spreadsheet + pembaca data
js/app.js         ← fungsi bantu bersama
js/halaman/       ← logika tiap layar
assets/logo-stmm.png
```

## Cara memakai

1. Ekstrak zip ini.
2. Klik dua kali `index.html` untuk mencobanya di browser.
3. Unggah **isi** folder `galeri-karya-stmm` (bukan foldernya) ke repositori GitHub-mu:
   **Add file → Upload files → Commit changes**.
4. Aktifkan GitHub Pages: **Settings → Pages → Deploy from a branch → main / (root)**.

## Data dari Google Spreadsheet milikmu

Isi galeri diambil dari Google Spreadsheet milikmu sendiri.
Setelah tersambung, menambah atau mengubah karya cukup lewat spreadsheet, tanpa mengubah kode.

1. Unggah `Template_Spreadsheet_Galeri_Karya_STMM.xlsx` ke Google Drive, buka,
   lalu **File → Simpan sebagai Google Spreadsheet**.
2. **File → Bagikan → Publikasikan ke web**: pilih tab **KARYA**, format
   **Nilai yang dipisahkan koma (.csv)**, klik Publikasikan, salin link-nya.
   Ulangi untuk tab **KREATOR**.
3. Tempel kedua link di `js/sumber-data.js`, lalu Save:

```js
const SUMBER_DATA = {
  karya:   'https://docs.google.com/spreadsheets/d/e/…/pub?gid=…&single=true&output=csv',
  kreator: 'https://docs.google.com/spreadsheets/d/e/…/pub?gid=…&single=true&output=csv',
  tampilkanDummy: true
};
```

4. Unggah isi folder ke repositori GitHub, lalu buka galerimu di **github.io**.

Catatan:
- Data spreadsheet hanya terbaca dari **GitHub Pages**. Jika `index.html` dibuka langsung
  dari folder di komputer, browser memblokirnya dan yang tampil adalah data contoh.
- Perubahan di spreadsheet muncul di galeri setelah ±5 menit (tekan Ctrl + F5).
- Link kosong atau gagal dibaca → aplikasi memakai data contoh di `js/data.js`.
- `tampilkanDummy: false` → baris berstatus DUMMY disembunyikan.
- Jangan mengurutkan (sort) tab KARYA: nomor id dipakai di link `detail.html?id=…`.

## Rutinitas di lab (Deep Freeze)

- **Awal sesi:** repo di GitHub → **Code → Download ZIP** → ekstrak → buka di Antigravity.
- **Akhir sesi:** **Add file → Upload files** → seret **isi** folder → tulis pesan commit → **Commit changes**.
