/* Komponen: kotak kelompok tanaman (dipakai di Home dan Tentang) */
function categoryTile(key){
  const list = P.filter(p => p.cat === key), c = CATS[key];
  const min = Math.min(...list.map(p => p.days));
  const names = list.slice(0,3).map(p => p.name).join(', ');
  return `<a class="tile" href="#catalog" data-cat="${key}" style="--tone:${c.tone};--tink:${c.ink}">
      ${drawArt(list[0])}
      <div><h3>${c.label}</h3><p>${list.length} varietas, ${list[0].bloom?'berbunga':'panen'} mulai &plusmn;${min} hari. ${names}.</p></div></a>`;
}

function CategoryTiles(){ return Object.keys(CATS).map(categoryTile).join(''); }

function Categories(){
  return `<section class="sec">
    <div class="wrap">
      <div class="sec-head">
        <div><h2>Mau menanam apa?</h2><p>Empat kelompok biji, dari yang panen dalam sebulan sampai yang berbunga di pot.</p></div>
      </div>
      <div class="tiles">${CategoryTiles()}</div>
    </div>
  </section>`;
}
