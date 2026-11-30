# Lumbung Benih

Website katalog toko biji tanaman. Situs statis: HTML, CSS, dan JavaScript biasa, tanpa proses build.

## Struktur

```
index.html            kerangka halaman (isinya diisi komponen JS)
css/
  base.css            warna, font, reset, tombol
  header.css          menu atas
  hero.css            bagian pembuka di Home
  sections.css        judul bagian dan latar selang-seling
  categories.css      kotak kelompok tanaman
  packet.css          kartu biji berbentuk bungkus
  catalog.css         filter dan pencarian katalog
  stages.css          tahap biji sampai panen
  steps.css           langkah cara pesan
  about.css           halaman Tentang
  footer.css          footer
  dialogs.css         jendela detail dan daftar pesan
js/
  data.js             nama toko, nomor WhatsApp, kontak, data 17 biji
  art.js              gambar tanaman (SVG)
  state.js            fungsi bantu dan state bersama
  components/         satu file per komponen (header, footer, hero, katalog, dll.)
  router.js           perpindahan halaman (#home, #catalog, #about)
  main.js             titik awal dan penanganan klik
```

## Yang biasanya diubah

- Nama toko, nomor WhatsApp, kontak: `js/data.js`
- Harga dan data tanam: `js/data.js` (array `P`)
- Warna: bagian `:root` di `css/base.css`
- Teks Home: `js/components/hero.js`, `steps.js`, dan lainnya
- Teks Tentang: `js/components/about.js`

## Menjalankan

Buka `index.html` di browser. Tidak perlu install apa pun.

## Deploy ke Netlify

Hubungkan repository GitHub ke Netlify. Build command dikosongkan, Publish directory diisi `.` (satu titik).
