/* Halaman Tentang: cerita toko, panduan menanam, dan pertanyaan umum */
function About(){
  return `<div class="wrap">
    <div class="page-title">
      <h1>Toko biji untuk kebun kecil</h1>
    </div>
    <section class="sec two" style="padding-top:16px">
      <div class="prose">
        <p>${SHOP} menjual biji sayur, buah, herbal, dan bunga untuk orang yang menanam di pot, polybag, dan pekarangan sempit.</p>
        <p>Kami menulis keterangan tanam yang jelas di setiap bungkus: berapa hari sampai berkecambah, sedalam apa biji ditanam, dan berapa jarak antar tanaman. Dengan begitu pemula bisa mulai tanpa harus bertanya dulu.</p>
        <p>Pesanan diterima lewat WhatsApp, jadi kamu bisa bertanya langsung soal biji mana yang cocok untuk tempatmu.</p>
      </div>
      <div class="tiles" style="grid-template-columns:1fr">${CategoryTiles()}</div>
    </section>

    <section class="sec two" style="border-top:1px solid var(--line)">
      <div>
        <h2 style="font-size:clamp(1.6rem,3vw,2.1rem);font-weight:800;margin-bottom:18px">Panduan menanam singkat</h2>
        <ol class="guide">
          <li><div><b>Siapkan media</b><span>Campur tanah gembur dan kompos dengan perbandingan 2:1. Pakai wadah yang berlubang di dasar.</span></div></li>
          <li><div><b>Tanam sedalam 2 sampai 3 kali ukuran biji</b><span>Biji sangat halus cukup ditabur di permukaan dan ditekan pelan.</span></div></li>
          <li><div><b>Siram lembap, jangan becek</b><span>Gunakan semprotan halus agar biji tidak terbawa air.</span></div></li>
          <li><div><b>Jarangkan atau pindahkan bibit</b><span>Saat bibit punya 3 sampai 4 daun, atur jaraknya sesuai keterangan di bungkus.</span></div></li>
        </ol>
      </div>
      <div class="faq">
        <h2 style="font-size:clamp(1.6rem,3vw,2.1rem);font-weight:800;margin-bottom:18px">Pertanyaan umum</h2>
        <details><summary>Bagaimana menyimpan biji yang belum ditanam?</summary><p>Simpan di tempat sejuk, kering, dan tertutup rapat. Hindari ruangan lembap dan sinar matahari langsung.</p></details>
        <details><summary>Bisa ditanam di pot kecil?</summary><p>Sayur daun dan herbal bisa tumbuh di pot kecil. Tanaman buah seperti tomat, terong, dan cabai butuh pot yang lebih dalam, sekitar 30 cm.</p></details>
        <details><summary>Kenapa biji saya tidak tumbuh?</summary><p>Penyebab paling umum: ditanam terlalu dalam, tanah terlalu basah atau kering, dan suhu terlalu dingin. Cek kedalaman tanam di halaman detail tiap biji.</p></details>
        <details><summary>Kapan waktu tanam terbaik?</summary><p>Sebagian besar biji di sini bisa ditanam sepanjang tahun di dataran rendah. Saat musim hujan, pastikan wadah punya drainase yang baik.</p></details>
      </div>
    </section>
  </div>`;
}

function mountAbout(){ $('#page-about').innerHTML = About(); }
