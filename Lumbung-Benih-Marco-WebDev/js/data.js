/* ===== Pengaturan toko: ganti sesuai kebutuhan ===== */
const WA_NUMBER = '6281200000000'; // nomor WhatsApp tanpa tanda + atau 0 di depan
const SHOP = 'Lumbung Benih';
const CONTACT = {wa:'0812-0000-0000', ig:'@lumbungbenih', city:'Jakarta, Indonesia'};

const CATS = {
  daun:  {label:'Sayur daun',     tone:'#CDE8B0', ink:'#2C5F2E'},
  buah:  {label:'Sayur buah',     tone:'#F8D3C4', ink:'#8A2E1B'},
  herbal:{label:'Herbal & bumbu', tone:'#C6E4DD', ink:'#1D5E54'},
  bunga: {label:'Bunga',          tone:'#FBE9A8', ink:'#7A5A05'}
};

/* ===== Data biji ===== */
const P = [
 {id:'kangkung',name:'Kangkung Darat',latin:'Ipomoea reptans',cat:'daun',price:8000,pack:'10 g',days:25,germ:'3-5',depth:'1-2 cm',gap:'10 cm',sun:'Matahari penuh',beginner:true,
  desc:'Tumbuh cepat dan tahan panas. Panen dengan memotong 3-4 cm di atas tanah, batangnya akan bertunas lagi.',tip:'Sebar rapat di pot dangkal dan jaga tanah tetap lembap.',art:['leaf','#4E9A3F','#7BC25F']},
 {id:'bayam',name:'Bayam Hijau',latin:'Amaranthus tricolor',cat:'daun',price:7000,pack:'5 g',days:25,germ:'4-7',depth:'0,5-1 cm',gap:'10 cm',sun:'Penuh atau sebagian',beginner:true,
  desc:'Daun lembut untuk sayur bening. Cabut seluruh tanaman saat tingginya sekitar 20 cm.',tip:'Tanam bertahap setiap 2 minggu agar panennya tidak datang sekaligus.',art:['leaf','#2E8B4E','#5CB36A']},
 {id:'pakcoy',name:'Sawi Pakcoy',latin:'Brassica rapa',cat:'daun',price:9000,pack:'3 g',days:30,germ:'3-5',depth:'0,5-1 cm',gap:'20 cm',sun:'Sebagian sampai penuh',beginner:true,
  desc:'Batang tebal dan renyah. Cocok untuk tumis dan sup.',tip:'Hindari tanah tergenang dan siram pada pagi hari.',art:['leaf','#3C8F45','#A5D58A']},
 {id:'selada',name:'Selada Keriting',latin:'Lactuca sativa',cat:'daun',price:10000,pack:'1 g',days:40,germ:'4-7',depth:'Permukaan',gap:'25 cm',sun:'Sebagian (pagi)',beginner:false,
  desc:'Daun keriting renyah untuk salad. Daun luar bisa dipetik satu per satu.',tip:'Biji selada butuh cahaya untuk berkecambah, jadi tutup dengan tanah setipis mungkin.',art:['leaf','#7CC24B','#A7DA6C']},

 {id:'tomat',name:'Tomat Cherry',latin:'Solanum lycopersicum',cat:'buah',price:15000,pack:'15 biji',days:70,germ:'5-10',depth:'0,5-1 cm',gap:'50 cm',sun:'Matahari penuh',beginner:false,
  desc:'Buah kecil manis yang tumbuh bergerombol. Batangnya perlu ajir untuk menopang.',tip:'Pindahkan bibit ke pot sedalam 30 cm setelah punya 3-4 daun.',art:['fruit','#D8382B','#2F7A3A']},
 {id:'cabai',name:'Cabai Rawit',latin:'Capsicum frutescens',cat:'buah',price:12000,pack:'20 biji',days:90,germ:'7-14',depth:'0,5-1 cm',gap:'50 cm',sun:'Matahari penuh',beginner:false,
  desc:'Tanaman tahan lama yang berbuah berkali-kali. Berkecambah lebih lambat dari sayur daun.',tip:'Rendam biji semalam dalam air hangat untuk membantu berkecambah.',art:['long','#D0261F','#2F7A3A',9,3]},
 {id:'terong',name:'Terong Ungu',latin:'Solanum melongena',cat:'buah',price:12000,pack:'20 biji',days:80,germ:'7-14',depth:'0,5-1 cm',gap:'60 cm',sun:'Matahari penuh',beginner:false,
  desc:'Buah panjang berkulit ungu mengilap. Suka matahari penuh.',tip:'Pindahkan ke polybag besar setelah bibit punya 4 helai daun.',art:['long','#5B2A7A','#2F7A3A',22,2]},
 {id:'timun',name:'Timun Jepang',latin:'Cucumis sativus',cat:'buah',price:14000,pack:'10 biji',days:50,germ:'3-7',depth:'1-2 cm',gap:'40 cm',sun:'Matahari penuh',beginner:false,
  desc:'Buah renyah berkulit tipis. Rambatkan pada ajir atau jaring.',tip:'Tanam langsung di wadah akhir karena akarnya tidak suka dipindah.',art:['long','#3E9B4A','#1F5F2E',16,2]},
 {id:'kacang',name:'Kacang Panjang',latin:'Vigna unguiculata',cat:'buah',price:9000,pack:'15 biji',days:55,germ:'4-7',depth:'2-3 cm',gap:'30 cm',sun:'Matahari penuh',beginner:true,
  desc:'Merambat cepat dan terus berbuah selama dipanen rutin.',tip:'Rendam biji 2-3 jam sebelum tanam dan pasang ajir saat tanaman setinggi 20 cm.',art:['long','#5CA83F','#2F7A3A',5,4]},

 {id:'kemangi',name:'Kemangi',latin:'Ocimum x africanum',cat:'herbal',price:8000,pack:'2 g',days:45,germ:'5-10',depth:'0,3-0,5 cm',gap:'25 cm',sun:'Matahari penuh',beginner:true,
  desc:'Aroma kuat untuk lalapan dan pepes. Pangkas pucuknya agar tanaman bercabang.',tip:'Buang kuncup bunga supaya daunnya tetap banyak.',art:['sprig','#2F9B52','#1F6B43']},
 {id:'basil',name:'Basil Genovese',latin:'Ocimum basilicum',cat:'herbal',price:12000,pack:'1 g',days:50,germ:'5-10',depth:'0,3-0,5 cm',gap:'25 cm',sun:'Matahari penuh',beginner:false,
  desc:'Daun lebar beraroma manis untuk pesto dan pasta.',tip:'Siram di pangkal tanaman, bukan di daunnya.',art:['sprig','#2A8A45','#58B368']},
 {id:'seledri',name:'Seledri',latin:'Apium graveolens',cat:'herbal',price:10000,pack:'1 g',days:70,germ:'10-21',depth:'Permukaan',gap:'20 cm',sun:'Sebagian',beginner:false,
  desc:'Berkecambah lambat tetapi bisa dipanen berulang. Petik batang bagian luar.',tip:'Taburkan biji di permukaan dan tekan pelan. Jangan terlalu dalam.',art:['blades','#8CC152','#E9F3D4',5]},
 {id:'bawang',name:'Bawang Daun',latin:'Allium fistulosum',cat:'herbal',price:9000,pack:'2 g',days:60,germ:'7-14',depth:'0,5-1 cm',gap:'15 cm',sun:'Matahari penuh',beginner:true,
  desc:'Mudah dirawat dan bisa dipanen berulang dengan memotong ujung daunnya.',tip:'Sisakan 3 cm dari pangkal saat memotong.',art:['blades','#4FA84A','#F1F6E6',5]},

 {id:'matahari',name:'Bunga Matahari Pendek',latin:'Helianthus annuus',cat:'bunga',price:10000,pack:'10 biji',days:60,germ:'5-10',depth:'2-3 cm',gap:'30 cm',sun:'Matahari penuh',beginner:true,bloom:true,
  desc:'Varietas pendek yang muat di pot besar. Bunga kuning besar dengan tengah cokelat.',tip:'Tanam langsung di wadah akhir dan beri matahari seharian.',art:['bloom','#F2B71E','#5A3A1A',{n:14,rx:6,ry:14,d:24,cr:15}]},
 {id:'gemitir',name:'Gemitir',latin:'Tagetes erecta',cat:'bunga',price:8000,pack:'30 biji',days:55,germ:'4-7',depth:'0,5-1 cm',gap:'25 cm',sun:'Matahari penuh',beginner:true,bloom:true,
  desc:'Bunga oranye cerah berlapis yang sering ditanam di sela kebun sayur.',tip:'Petik bunga yang layu agar tanaman terus berbunga.',art:['bloom','#F08A1C','#C45A0E',{n:16,rx:7,ry:13,d:22,cr:9,c2:'#F7B04E',n2:12,rx2:6,ry2:10,d2:14}]},
 {id:'kosmos',name:'Kosmos Oranye',latin:'Cosmos sulphureus',cat:'bunga',price:8000,pack:'25 biji',days:50,germ:'5-10',depth:'0,5-1 cm',gap:'30 cm',sun:'Matahari penuh',beginner:true,bloom:true,
  desc:'Bunga oranye berkelopak tipis yang tahan panas.',tip:'Jangan terlalu banyak pupuk. Tanah yang terlalu subur membuat daun lebat tetapi bunganya sedikit.',art:['bloom','#F28A22','#E8B923',{n:8,rx:11,ry:16,d:22,cr:8}]},
 {id:'zinnia',name:'Zinnia Campur',latin:'Zinnia elegans',cat:'bunga',price:10000,pack:'25 biji',days:60,germ:'4-7',depth:'0,5-1 cm',gap:'25 cm',sun:'Matahari penuh',beginner:true,bloom:true,
  desc:'Bunga berlapis dengan warna campur. Cocok untuk dipotong dan dirangkai.',tip:'Beri jarak agar udara mengalir dan daun tidak berjamur.',art:['bloom','#E2457A','#F2B71E',{n:14,rx:7,ry:16,d:24,cr:8,c2:'#F07AA0',n2:12,rx2:6,ry2:11,d2:15}]}
];
const byId = Object.fromEntries(P.map(p => [p.id, p]));
