/* Komponen: lima tahap dari biji sampai panen (contoh kangkung darat) */
function Stages(){
  const lf = (x,y,r,s,c) => `<ellipse cx="0" cy="${-s}" rx="${s*.55}" ry="${s}" transform="translate(${x} ${y}) rotate(${r})" fill="${c}"/>`;
  const G = '#4E9A3F', G2 = '#7BC25F', ST = '#3F8A3F';
  const soil = '<rect x="0" y="72" width="100" height="28" rx="6" fill="#8A6542"/><rect x="0" y="72" width="100" height="5" fill="#6E4F31"/>';
  const stem = h => `<path d="M50 74L50 ${h}" stroke="${ST}" stroke-width="3" stroke-linecap="round"/>`;

  const drawings = [
    `<ellipse cx="50" cy="84" rx="6" ry="4" transform="rotate(-20 50 84)" fill="#D2AC62"/>`,
    stem(58) + lf(50,60,-55,7,G2) + lf(50,60,55,7,G2),
    stem(44) + lf(50,48,-50,10,G) + lf(50,48,50,10,G),
    stem(32) + lf(50,60,-65,10,G) + lf(50,60,65,10,G) + lf(50,44,-40,13,G2) + lf(50,44,40,13,G2) + lf(50,34,0,12,G),
    stem(18) + lf(50,66,-72,12,G) + lf(50,66,72,12,G) + lf(50,52,-52,15,G2) + lf(50,52,52,15,G2) + lf(50,38,-32,16,G) + lf(50,38,32,16,G) + lf(50,26,0,16,G2)
  ];
  const labels = [
    ['Hari 0','Biji ditanam 1-2 cm'], ['Hari 4','Berkecambah'], ['Hari 10','Daun pertama'],
    ['Hari 18','Tumbuh rimbun'], ['Hari 25','Siap panen']
  ];
  const cards = labels.map((l,i) =>
    `<div class="stage"><svg viewBox="0 0 100 100" aria-hidden="true">${soil}${drawings[i]}</svg><b>${l[0]}</b><small>${l[1]}</small></div>`
  ).join('');

  return `<section class="sec">
    <div class="wrap">
      <div class="sec-head">
        <div><h2>Dari biji sampai panen</h2><p>Contoh kangkung darat. Tanaman lain punya jadwal sendiri, dan semuanya tertulis di halaman detail.</p></div>
      </div>
      <div class="stages">${cards}</div>
    </div>
  </section>`;
}
