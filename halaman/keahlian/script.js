(function () {
  var $ = function (id) { return document.getElementById(id); };
  Halaman.pilihan($('daftar'), CV.keahlian.map(function (k) { return { kode: k.nama, nama: k.nama }; }), function (kode) {
    var k = CV.keahlian.find(function (x) { return x.nama === kode; });
    $('butir').textContent = '';
    k.isi.forEach(function (t) { $('butir').appendChild(Halaman.el('li', '', t)); });
    $('bukti').textContent = k.bukti + '.';
    Halaman.segarkan($('butir'));
  });
  Halaman.mulai({ id: 'keahlian' });
})();
