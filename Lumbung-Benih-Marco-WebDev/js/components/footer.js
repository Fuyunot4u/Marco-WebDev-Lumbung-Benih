/* Komponen: footer (kontak ada di data.js, objek CONTACT) */
function Footer(){
  return `<div class="wrap foot-grid">
    <div>
      <h3>${SHOP}</h3>
      <p>Biji sayur, buah, herbal, dan bunga untuk kebun kecil.</p>
    </div>
    <div>
      <h3>Halaman</h3>
      <ul>
        <li><a href="#home">Home</a></li>
        <li><a href="#catalog" data-cat="all">Katalog</a></li>
        <li><a href="#about">Tentang</a></li>
      </ul>
    </div>
    <div>
      <h3>Kontak</h3>
      <ul>
        <li>WhatsApp: ${CONTACT.wa}</li>
        <li>Instagram: ${CONTACT.ig}</li>
        <li>${CONTACT.city}</li>
      </ul>
    </div>
  </div>
  <div class="wrap legal">&copy; 2026 ${SHOP}. Semua hak dilindungi.</div>`;
}

function mountFooter(){ $('#site-footer').innerHTML = Footer(); }
