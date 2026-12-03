/* =====================================================
   DATA SITUS — hanya file ini yang biasanya perlu kamu edit.
   Foto: taruh di assets/images/ (lihat README.md).
   ===================================================== */

const ME = {
  name: "Ardi Lukmanul Hakim",
  role: "Graphic designer",
  headline: ["Desain yang rapi,", "selesai tepat waktu,", "dan konsisten."],
  intro: "Graphic designer dan mahasiswa Universitas Pamulang. Saya mengerjakan konten media sosial, banner, logo, ilustrasi, dan kemasan produk untuk berbagai brand.",
  aboutTitle: "Desain adalah tanggung jawab dan konsistensi.",
  bio: "Saya graphic designer berpengalaman sekaligus mahasiswa Universitas Pamulang. Kelebihan utama saya adalah disiplin waktu: selalu menyelesaikan proyek tepat waktu tanpa mengorbankan kualitas. Bagi saya, desain bukan hanya visual, tetapi juga tanggung jawab dan konsistensi.",
  photo: "assets/images/profile/foto.jpg",   // kalau file belum ada, tampil inisial nama
  skills: ["Social Media Design", "Banner & Print", "Logo & Branding", "Ilustrasi Maskot", "Packaging Design"],
  tools: ["Adobe Illustrator", "Adobe Photoshop", "Canva", "CapCut", "Affinity"],
  experience: [
    { title: "PT. SWI Marine Indo",         sub: "Graphic Design",                 time: "2025 – 2026" },
    { title: "PT. Ran Cosmetic Indonesia",  sub: "Graphic Design",                 time: "2024 – 2025" },
    { title: "PT. Global Prima Textile Indo", sub: "Graphic Design & Shopkeeper",  time: "2022 – 2024" },
    { title: "PT. Indomarco Prismatama",    sub: "Pramuniaga & Kasir · magang 3 bulan", time: "2021" },
    { title: "MS. Digital Printing",        sub: "Staff Printing · magang 3 bulan", time: "2019" }
  ],
  education: [
    { title: "Universitas Pamulang",        sub: "Semester 5 (aktif)",             time: "Sekarang" },
    { title: "SMK Bintang Nusantara",       sub: "Multimedia",                     time: "2017 – 2020" },
    { title: "MTs Baitis Salmah",           sub: "",                               time: "2014 – 2017" },
    { title: "SDN Pondok Pucung 01",        sub: "",                               time: "2008 – 2014" }
  ],
  contactLead: "Butuh desainer untuk proyek berikutnya?",
  contactTitle: "Mari buat desain bersama.",
  email: "Abc.ardi.xyz@gmail.com",
  socials: [
    ["WhatsApp", "https://wa.me/628994872984"],
    ["Instagram", "https://instagram.com/"],   // ganti dengan akunmu
    ["Behance", "https://behance.net/"]        // ganti atau hapus baris ini
  ]
};

/* Setiap proyek punya folder sendiri: assets/images/projects/<slug>/
   - cover.jpg        → sampul (preview saat hover & kartu "Proyek lainnya")
   - 01.jpg, 02.jpg…  → isi galeri, urut sesuai nomor
   - n                → jumlah gambar galeri
   - ratios           → rasio gambar (lebar/tinggi), diulang berurutan. Contoh: "4/5" feed, "9/16" story, "1/1" persegi
   - ext              → ekstensi file (jpg, png, webp). Opsional, default jpg.
   Jika file belum ada, otomatis tampil placeholder warna. */
const P = [
  { slug: "supervital-social", title: "Supervital Social Media", cat: ["Social Media"], year: "2026", hue: 355, n: 8, ratios: ["4/5"],
    software: "Adobe Photoshop, Illustrator",
    desc: "Konten feed dan carousel untuk brand perawatan aquarium: edukasi kualitas air, promo produk, ucapan hari besar, dan event kontes. Identitas merah dijaga konsisten di seluruh postingan." },

  { slug: "ran-cosmetic", title: "RAN Cosmetic", cat: ["Social Media"], year: "2025", hue: 20, n: 8, ratios: ["4/5"],
    software: "Adobe Photoshop, Canva",
    desc: "Desain postingan promo untuk produk kosmetik dan sunscreen: peluncuran produk, diskon, testimoni, dan campaign musiman dengan warna yang disesuaikan per produk." },

  { slug: "supervital-story", title: "Supervital Story", cat: ["Social Media"], year: "2026", hue: 340, n: 6, ratios: ["9/16"],
    software: "Adobe Photoshop, Illustrator",
    desc: "Rangkaian story vertikal untuk hari besar nasional dan keagamaan serta promo event, dengan tata letak yang tetap terbaca jelas di layar ponsel." },

  { slug: "banner-print", title: "Banner Print", cat: ["Banner & Print"], year: "2025", hue: 210, n: 4, ratios: ["5/2"],
    software: "Adobe Illustrator, Photoshop",
    desc: "Banner untuk kebutuhan cetak dan marketplace: produk kosmetik dan perawatan aquarium, dengan hierarki visual yang jelas dan siap cetak." },

  { slug: "ilustrasi-maskot", title: "Ilustrasi Maskot", cat: ["Ilustrasi"], year: "2025", hue: 28, n: 6, ratios: ["1/1"],
    software: "Adobe Illustrator",
    desc: "Kumpulan ilustrasi vektor bergaya maskot: karakter, emblem, dan ikon dengan outline tegas dan warna berani." },

  { slug: "logo-folio", title: "Logo Folio", cat: ["Logo & Branding"], year: "2025", hue: 300, n: 4, ratios: ["1/1"],
    software: "Adobe Illustrator",
    desc: "Pilihan desain logo untuk brand kecantikan, organisasi mahasiswa, dan identitas usaha, lengkap dengan variasi warna." },

  { slug: "nikita-star", title: "Nikita Star Packaging", cat: ["Packaging"], year: "2026", hue: 175, n: 3, ratios: ["4/3", "3/4", "4/3"],
    software: "Adobe Illustrator",
    desc: "Desain kemasan dus untuk perlengkapan aquarium: dieline lengkap dengan keunggulan produk, cara pemasangan, dan sisi-sisi kemasan." }
];

/* ---- Jangan diubah: menyusun path gambar otomatis ---- */
P.forEach(p => {
  const dir = `assets/images/projects/${p.slug}/`, ext = p.ext || "jpg";
  p.cover = `${dir}cover.${ext}`;
  p.imgs = Array.from({ length: p.n }, (_, i) => `${dir}${String(i + 1).padStart(2, "0")}.${ext}`);
});
