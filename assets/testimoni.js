/* Isi hanya dengan testimoni asli yang sudah diizinkan klien, contoh format:
   {nama:"Nama bisnis", proyek:"Jenis proyek", kutipan:"Kalimat asli klien"}
   Selama daftar kosong, bagian testimoni tidak tampil. */
(function(){
  var data=[];
  var s=document.getElementById('testimoni');
  if(!s||!data.length)return;
  data.forEach(function(d){
    var q=document.createElement('blockquote');
    [['p',d.kutipan],['strong',d.nama],['span',d.proyek]].forEach(function(x){
      var e=document.createElement(x[0]);e.textContent=x[1];q.appendChild(e);
    });
    s.querySelector('.testi').appendChild(q);
  });
  s.hidden=false;
})();
