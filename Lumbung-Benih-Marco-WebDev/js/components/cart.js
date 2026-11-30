/* Komponen: daftar pesan (panel samping) dan pengiriman ke WhatsApp */
function mountCart(){
  $('#cart').innerHTML = `<header><h2>Daftar pesan</h2><button class="chipbtn" type="button" data-close>Tutup</button></header>
    <div class="body" id="cartBody"></div>
    <div class="tail" id="cartTail"></div>`;
}

function cartTotal(){ let t = 0; cart.forEach((q,id) => t += q * byId[id].price); return t; }

function cartText(){
  let s = `Halo ${SHOP}, saya mau pesan:\n`;
  cart.forEach((q,id) => { const p = byId[id]; s += `- ${p.name} x${q} (${fmt(p.price*q)})\n`; });
  return s + `Total: ${fmt(cartTotal())}`;
}

function renderCart(){
  const n = [...cart.values()].reduce((a,b) => a + b, 0);
  $('#cartCount').textContent = n;

  if(!cart.size){
    $('#cartBody').innerHTML = '<p style="padding:20px 0;color:var(--muted)">Daftar pesanmu masih kosong. Buka katalog dan tekan Pesan pada biji yang kamu mau.</p>';
    $('#cartTail').innerHTML = '<a class="btn" href="#catalog" data-cat="all" data-close>Buka katalog</a>';
    return;
  }

  let rows = '';
  cart.forEach((q,id) => { const p = byId[id];
    rows += `<div class="line"><div><b>${p.name}</b><br><small>${fmt(p.price)} &middot; ${p.pack}</small></div>
      <div class="qty"><button type="button" data-dec="${id}" aria-label="Kurangi ${p.name}">-</button><span>${q}</span><button type="button" data-inc="${id}" aria-label="Tambah ${p.name}">+</button></div></div>`;
  });
  $('#cartBody').innerHTML = rows;

  const href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(cartText())}`;
  $('#cartTail').innerHTML = `<div class="total"><span>Total</span><span>${fmt(cartTotal())}</span></div>
    <a class="btn" href="${href}" target="_blank" rel="noopener">Kirim lewat WhatsApp</a>
    <button class="btn ghost" type="button" id="copyOrder">Salin pesanan</button>
    <p class="note">Ongkos kirim dibahas lewat WhatsApp.</p>`;
}

function change(id, d){
  const q = (cart.get(id) || 0) + d;
  if(q <= 0) cart.delete(id); else cart.set(id, q);
  renderCart();
}
