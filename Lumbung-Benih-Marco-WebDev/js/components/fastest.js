/* Komponen: empat biji dengan umur panen terpendek */
function Fastest(){
  const fast = P.filter(p => !p.bloom).sort((a,b) => a.days - b.days || a.price - b.price).slice(0,4);
  return `<section class="sec band-alt">
    <div class="wrap">
      <div class="sec-head">
        <div><h2>Panen paling cepat</h2><p>Empat biji dengan umur panen terpendek. Cocok untuk percobaan pertama.</p></div>
        <a class="btn ghost small" href="#catalog" data-cat="all" data-sort="fast">Urutkan semua dari yang tercepat</a>
      </div>
      <div class="grid">${fast.map(packet).join('')}</div>
    </div>
  </section>`;
}
