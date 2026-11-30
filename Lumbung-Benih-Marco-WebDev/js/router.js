/* Perpindahan halaman lewat hash di alamat: #home, #catalog, #about */
const pages = ['home','catalog','about'];

function route(){
  let h = location.hash.slice(1); if(!pages.includes(h)) h = 'home';
  pages.forEach(n => { $('#page-' + n).hidden = n !== h; });
  document.querySelectorAll('[data-nav]').forEach(a => {
    if(a.dataset.nav === h) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current');
  });
  if(h === 'catalog') renderCatalog();
  window.scrollTo(0,0);
}

window.addEventListener('hashchange', route);
