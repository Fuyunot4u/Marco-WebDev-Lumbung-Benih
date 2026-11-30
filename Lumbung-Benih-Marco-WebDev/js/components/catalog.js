/* Halaman Katalog: filter, pencarian, pengurutan, dan daftar kartu biji */
function Catalog(){
  return `<div class="wrap">
    <div class="page-title">
      <h1>Katalog biji</h1>
      <p>Tekan bungkus untuk melihat cara tanam lengkap. Tekan Pesan untuk memasukkannya ke daftar pesan.</p>
    </div>
    <div class="controls">
      <div class="chips" id="chips" role="group" aria-label="Kelompok tanaman"></div>
    </div>
    <div class="controls">
      <label class="field" for="q">Cari <input id="q" type="search" placeholder="mis. tomat"></label>
      <label class="field" for="sort">Urutkan
        <select id="sort">
          <option value="default">Bawaan</option>
          <option value="fast">Panen tercepat</option>
          <option value="cheap">Harga terendah</option>
          <option value="name">Nama A-Z</option>
        </select>
      </label>
      <button class="chipbtn" type="button" id="beginner" aria-pressed="false">Mudah untuk pemula</button>
    </div>
    <p class="count" id="count" aria-live="polite"></p>
    <div class="grid" id="grid"></div>
  </div>`;
}

function renderChips(){
  const all = [['all','Semua',P.length]].concat(Object.keys(CATS).map(k => [k, CATS[k].label, P.filter(p => p.cat === k).length]));
  $('#chips').innerHTML = all.map(([k,l,n]) => `<button class="chipbtn" type="button" data-filter="${k}" aria-pressed="${f.cat===k}">${l} (${n})</button>`).join('');
}

function renderCatalog(){
  renderChips();
  if(document.activeElement !== $('#q')) $('#q').value = f.q;
  $('#sort').value = f.sort;
  $('#beginner').setAttribute('aria-pressed', String(f.beginner));

  let list = P.filter(p => (f.cat==='all' || p.cat===f.cat) && (!f.beginner || p.beginner) && (!f.q || (p.name+' '+p.latin).toLowerCase().includes(f.q)));
  if(f.sort==='fast')  list = [...list].sort((a,b) => a.days-b.days || a.price-b.price);
  if(f.sort==='cheap') list = [...list].sort((a,b) => a.price-b.price);
  if(f.sort==='name')  list = [...list].sort((a,b) => a.name.localeCompare(b.name,'id'));

  $('#count').textContent = list.length + ' varietas ditampilkan';
  $('#grid').innerHTML = list.length
    ? list.map(packet).join('')
    : '<div class="empty">Tidak ada biji yang cocok. Hapus kata pencarian atau matikan filter pemula.</div>';
}

function mountCatalog(){
  $('#page-catalog').innerHTML = Catalog();
  $('#q').addEventListener('input', e => { f.q = e.target.value.trim().toLowerCase(); renderCatalog(); });
  $('#sort').addEventListener('change', e => { f.sort = e.target.value; renderCatalog(); });
}
