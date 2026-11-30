/* Komponen: hero di Home (judul, tombol, tiga bungkus biji) */
function Hero(){
  const fan = ['tomat','kangkung','matahari'].map(id => packetMini(byId[id])).join('');
  return `<section class="hero">
    <div class="wrap hero-grid">
      <div>
        <span class="kicker">Biji sayur, buah, herbal, dan bunga</span>
        <h1>Satu bungkus biji, satu kebun kecil.</h1>
        <p class="lead">Pilih biji untuk pot di balkon atau pekarangan sempit. Setiap bungkus mencantumkan lama berkecambah, kedalaman tanam, dan jarak tanam, jadi kamu tidak perlu menebak.</p>
        <div class="cta">
          <a class="btn" href="#catalog" data-cat="all">Lihat katalog</a>
          <a class="btn ghost" href="#about">Cara menanam</a>
        </div>
      </div>
      <div class="fan">${fan}</div>
    </div>
  </section>`;
}
