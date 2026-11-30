/* Komponen: kartu biji berbentuk bungkus (versi lengkap dan versi mini untuk hero) */
function packet(p){
  return `<article class="packet" style="${toneVars(p)}"><div class="packet-in">
    <button class="packet-open" type="button" data-open="${p.id}" aria-label="Lihat detail ${p.name}">
      <span class="band"><span class="chip">${p.pack}</span><span class="chip r">${CATS[p.cat].label}</span>${drawArt(p)}</span>
      <span class="pname">${p.name}</span>
      <span class="latin">${p.latin}</span>
      <span class="fact"><span>Berkecambah</span><b>${p.germ} hari</b></span>
      <span class="fact"><span>${dayLabel(p)}</span><b>&plusmn;${p.days} hari</b></span>
      <span class="fact"><span>Kedalaman tanam</span><b>${p.depth}</b></span>
    </button>
    <div class="foot"><span class="price">${fmt(p.price)}</span><button class="add" type="button" data-add="${p.id}">+ Pesan</button></div>
  </div></article>`;
}

function packetMini(p){
  return `<a class="packet mini" href="#catalog" data-cat="all" style="${toneVars(p)}" aria-label="${p.name}, ${fmt(p.price)}"><div class="packet-in">
    <span class="band"><span class="chip">${p.pack}</span>${drawArt(p)}</span>
    <span class="pname">${p.name}</span>
    <span class="foot"><span class="price">${fmt(p.price)}</span></span>
  </div></a>`;
}
