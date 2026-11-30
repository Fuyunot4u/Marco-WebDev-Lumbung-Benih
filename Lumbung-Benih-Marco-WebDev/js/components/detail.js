/* Komponen: jendela detail biji (cara tanam lengkap) */
function mountDetail(){
  $('#detail').innerHTML = `<button class="closebtn" type="button" data-close>Tutup</button><div id="detailBody"></div>`;
}

function openDetail(id){
  const p = byId[id], c = CATS[p.cat];
  $('#detailBody').innerHTML = `<div class="detail" style="${toneVars(p)}">
    <div class="detail-art">${drawArt(p)}</div>
    <div class="detail-info">
      <h2>${p.name}</h2><span class="latin">${p.latin}</span>
      <p>${p.desc}</p>
      <dl class="specs">
        <dt>Isi bungkus</dt><dd>${p.pack}</dd>
        <dt>Berkecambah</dt><dd>${p.germ} hari</dd>
        <dt>${dayLabel(p)}</dt><dd>&plusmn;${p.days} hari setelah tanam</dd>
        <dt>Kedalaman tanam</dt><dd>${p.depth}</dd>
        <dt>Jarak tanam</dt><dd>${p.gap}</dd>
        <dt>Sinar matahari</dt><dd>${p.sun}</dd>
        <dt>Kelompok</dt><dd>${c.label}</dd>
        <dt>Tingkat</dt><dd>${p.beginner ? 'Mudah untuk pemula' : 'Perlu perawatan lebih'}</dd>
      </dl>
      <p class="tip"><b>Tips:</b> ${p.tip}</p>
      <div class="detail-actions"><span class="price">${fmt(p.price)}</span><button class="btn small" type="button" data-add="${p.id}">+ Pesan</button></div>
    </div></div>`;
  showDialog($('#detail'));
}
