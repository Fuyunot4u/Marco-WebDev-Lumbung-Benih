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
