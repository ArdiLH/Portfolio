# Portfolio — Ardi Lukmanul Hakim

Website portfolio statis (HTML/CSS/JS), tanpa build. Bisa dibuka langsung atau di-host di GitHub Pages.

## Struktur folder

```
portfolio/
├── index.html                      ← kerangka halaman
├── css/style.css                   ← seluruh tampilan
├── js/
│   ├── data.js                     ← EDIT DI SINI: profil, pengalaman, kontak, daftar proyek
│   └── main.js                     ← logika (routing, filter, lightbox)
└── assets/images/
    ├── profile/foto.jpg            ← foto profil (1:1)
    └── projects/
        ├── supervital-social/      ← cover.jpg + 01–08.jpg  (4:5)
        ├── ran-cosmetic/           ← cover.jpg + 01–08.jpg  (4:5)
        ├── supervital-story/       ← cover.jpg + 01–06.jpg  (9:16)
        ├── banner-print/           ← cover.jpg + 01–04.jpg  (5:2)
        ├── ilustrasi-maskot/       ← cover.jpg + 01–06.jpg  (1:1)
        ├── logo-folio/             ← cover.jpg + 01–04.jpg  (1:1)
        └── nikita-star/            ← cover.jpg + 01–03.jpg  (4:3, 3:4, 4:3)
```

Semua gambar sekarang masih **dummy**. Timpa dengan karya aslimu menggunakan nama file yang sama.

## Mengganti dummy dengan karya asli
1. Ekspor karyamu dengan rasio sesuai daftar di atas, lalu simpan sebagai `01.jpg`, `02.jpg`, dst.
2. Buat `cover.jpg` (disarankan 4:5) untuk sampul proyek.
3. Jika jumlah gambarnya beda, ubah `n` di `js/data.js`.
4. Pakai PNG/WebP? Tambahkan `ext: "png"` pada proyek itu.

Tips: lebar maksimal sekitar 1800 px dan kompres lewat squoosh.app supaya situs cepat.

## Menambah proyek baru
1. Buat folder `assets/images/projects/nama-proyek/` dan isi fotonya.
2. Salin satu blok proyek di `js/data.js`, ganti `slug` sesuai nama folder, lalu isi judul, kategori, tahun, deskripsi, dan `ratios`.

## Publish ke GitHub Pages
1. Buat repo baru dan upload seluruh isi folder ini (`index.html` harus di root repo).
2. Settings → Pages → Source: `Deploy from a branch` → branch `main`, folder `/ (root)`.
3. Tunggu 1–2 menit; situs aktif di `https://username.github.io/nama-repo/`.
