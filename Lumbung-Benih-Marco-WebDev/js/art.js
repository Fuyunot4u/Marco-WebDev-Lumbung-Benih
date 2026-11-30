/* ===== Gambar tanaman (SVG) ===== */
const SOIL = '<ellipse cx="60" cy="134" rx="34" ry="5" fill="rgba(70,45,20,.32)"/>';
function artLeaf(c,a){
  const L=(ang,col,len)=>`<g transform="translate(60 132) rotate(${ang})"><path d="M0 0C-${len*.28} -${len*.25} -${len*.26} -${len*.75} 0 -${len}C${len*.26} -${len*.75} ${len*.28} -${len*.25} 0 0Z" fill="${col}"/><path d="M0 -6L0 -${len-10}" stroke="rgba(0,0,0,.16)" stroke-width="2" fill="none"/></g>`;
  return L(-64,c,70)+L(64,c,70)+L(-34,a,92)+L(34,a,92)+L(0,c,102);
}
function artFruit(c,a){
  const fr=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><path d="M${x-r*.55} ${y-r*.1}a${r*.6} ${r*.6} 0 0 1 ${r*.45} -${r*.5}" stroke="rgba(255,255,255,.55)" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M${x-8} ${y-r+4}L${x} ${y-r+9}L${x+8} ${y-r+4}L${x+3} ${y-r+12}L${x} ${y-r+7}L${x-3} ${y-r+12}Z" fill="${a}"/>`;
  return `<path d="M60 134C60 112 56 90 60 66M60 104C50 104 44 98 38 92M60 100C70 100 78 96 86 90" stroke="${a}" stroke-width="4" fill="none" stroke-linecap="round"/>`
    +`<ellipse cx="44" cy="118" rx="13" ry="6" transform="rotate(-20 44 118)" fill="${a}"/><ellipse cx="78" cy="120" rx="13" ry="6" transform="rotate(20 78 120)" fill="${a}"/>`
    +fr(60,46,20)+fr(34,90,17)+fr(86,88,17);
}
function artLong(c,a,w,n){
  const xs = n===2?[40,80]:n===3?[30,60,90]:[24,48,72,96];
  const lens=[84,98,90,102], dx=[-6,4,-2,6];
  let s=`<path d="M16 24C45 14 75 14 104 24" stroke="${a}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  xs.forEach((x,i)=>{ s+=`<path d="M${x} 28C${x-14} 56 ${x+10} 90 ${x+dx[i]} ${28+lens[i]}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/><circle cx="${x}" cy="27" r="${Math.max(w*.6,4)}" fill="${a}"/>`; });
  return s;
}
function artSprig(c,a){
  let s=`<path d="M60 134L60 30" stroke="${a}" stroke-width="4" stroke-linecap="round"/>`;
  [110,88,66,44].forEach((y,i)=>{
    const col=i%2?a:c;
    s+=`<ellipse cx="42" cy="${y}" rx="18" ry="10" transform="rotate(-25 42 ${y})" fill="${col}"/><ellipse cx="78" cy="${y}" rx="18" ry="10" transform="rotate(25 78 ${y})" fill="${col}"/>`;
  });
  return s+`<ellipse cx="60" cy="24" rx="8" ry="15" fill="${c}"/>`;
}
function artBlades(c,a,n){
  const xs=[38,49,60,71,82], tops=[44,26,14,30,46], dx=[-6,-4,0,4,6];
  let s='';
  xs.forEach((x,i)=>{ s+=`<path d="M${x} 134C${x+dx[i]} 96 ${x+dx[i]*1.4} 60 ${x+dx[i]*1.8} ${tops[i]}" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round"/>`; });
  xs.forEach(x=>{ s+=`<path d="M${x} 134L${x} 112" stroke="${a}" stroke-width="9" stroke-linecap="butt"/>`; });
  return s;
}
function artBloom(c,ctr,o){
  const ring=(n,rx,ry,d,col,off)=>{ let s=''; for(let i=0;i<n;i++){ s+=`<ellipse cx="60" cy="${50-d}" rx="${rx}" ry="${ry}" transform="rotate(${off+i*360/n} 60 50)" fill="${col}"/>`; } return s; };
  let s=`<path d="M60 134C60 112 60 98 60 78" stroke="#3F8A3F" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="44" cy="114" rx="15" ry="7" transform="rotate(-25 44 114)" fill="#3F8A3F"/><ellipse cx="77" cy="104" rx="14" ry="6" transform="rotate(25 77 104)" fill="#3F8A3F"/>`;
  s+=ring(o.n,o.rx,o.ry,o.d,c,0);
  if(o.n2) s+=ring(o.n2,o.rx2,o.ry2,o.d2,o.c2,15);
  return s+`<circle cx="60" cy="50" r="${o.cr}" fill="${ctr}"/>`;
}
function drawArt(p){
  const [t,c,a,x,y]=p.art; let inner='';
  if(t==='leaf') inner=artLeaf(c,a);
  else if(t==='fruit') inner=artFruit(c,a);
  else if(t==='long') inner=artLong(c,a,x,y);
  else if(t==='sprig') inner=artSprig(c,a);
  else if(t==='blades') inner=artBlades(c,a,x);
  else inner=artBloom(c,a,x);
  return `<svg viewBox="0 0 120 140" aria-hidden="true" focusable="false">${SOIL}${inner}</svg>`;
}
