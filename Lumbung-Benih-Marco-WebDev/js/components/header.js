/* Komponen: header (logo, menu, tombol daftar pesan) */
function Header(){
  return `<div class="wrap bar">
    <a class="brand" href="#home" aria-label="${SHOP}, ke Home">
      <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C9 9 6 15 6 20a10 10 0 0 0 20 0c0-5-3-11-10-17Z" fill="#1F6B43"/><path d="M16 9v16M16 15l-5-3M16 20l5-3" stroke="#E9B63B" stroke-width="2" stroke-linecap="round" fill="none"/></svg>
      ${SHOP}
    </a>
    <nav aria-label="Menu utama">
      <a href="#home" data-nav="home">Home</a>
      <a href="#catalog" data-nav="catalog">Katalog</a>
      <a href="#about" data-nav="about">Tentang</a>
    </nav>
    <button class="cartbtn" type="button" id="cartBtn" aria-haspopup="dialog">Daftar pesan <span class="badge" id="cartCount" aria-live="polite">0</span></button>
  </div>`;
}

function mountHeader(){ $('#site-header').innerHTML = Header(); }
