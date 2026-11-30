/* Fungsi bantu dan state yang dipakai banyak komponen */
const $ = s => document.querySelector(s);
const fmt = n => 'Rp' + n.toLocaleString('id-ID');
const dayLabel = p => p.bloom ? 'Berbunga' : 'Panen';
const toneVars = p => `--tone:${CATS[p.cat].tone};--tink:${CATS[p.cat].ink}`;

const cart = new Map();                                      // daftar pesan: id biji -> jumlah
const f = {cat:'all', q:'', beginner:false, sort:'default'}; // filter katalog

function showDialog(d){ if(typeof d.showModal==='function') d.showModal(); else d.setAttribute('open',''); }
