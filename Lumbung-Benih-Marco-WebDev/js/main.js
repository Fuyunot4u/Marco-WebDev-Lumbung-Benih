/* Titik awal: pasang semua komponen, lalu tangani klik */
document.addEventListener('click', e => {
  const t = e.target.closest('button,a,dialog'); if(!t) return;
  if(t.matches('dialog') && e.target === t){ t.close(); return; }
  if(t.dataset.open){ openDetail(t.dataset.open); return; }
  if(t.dataset.add){
    change(t.dataset.add, 1);
    if(t.classList.contains('add')){
      const old = t.textContent; t.textContent = 'Ditambah'; t.classList.add('done');
      setTimeout(() => { t.textContent = old; t.classList.remove('done'); }, 900);
    }
    return;
  }
  if(t.dataset.inc){ change(t.dataset.inc, 1); return; }
  if(t.dataset.dec){ change(t.dataset.dec, -1); return; }
  if(t.dataset.filter){ f.cat = t.dataset.filter; renderCatalog(); return; }
  if(t.id === 'beginner'){ f.beginner = !f.beginner; renderCatalog(); return; }
  if(t.id === 'cartBtn'){ renderCart(); showDialog($('#cart')); return; }
  if(t.id === 'copyOrder'){
    const old = t.textContent;
    navigator.clipboard.writeText(cartText())
      .then(() => { t.textContent = 'Tersalin'; })
      .catch(() => { t.textContent = 'Salin tidak didukung'; })
      .finally(() => setTimeout(() => { t.textContent = old; }, 1400));
    return;
  }
  if(t.dataset.cat){
    f.cat = t.dataset.cat; f.q = '';
    if(t.dataset.sort) f.sort = t.dataset.sort;
    if(location.hash === '#catalog') renderCatalog();
  }
  if(t.hasAttribute('data-close')){ const d = t.closest('dialog'); if(d) d.close(); }
});

function start(){
  mountHeader(); mountFooter();
  mountHome(); mountCatalog(); mountAbout();
  mountDetail(); mountCart();
  renderCart(); route();
}
start();
