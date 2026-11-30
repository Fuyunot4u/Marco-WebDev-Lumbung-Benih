/* Halaman Home: menyusun komponen dari atas ke bawah */
function mountHome(){
  $('#page-home').innerHTML = Hero() + Categories() + Fastest() + Stages() + Steps();
}
