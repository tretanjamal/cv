(function () {
  var $ = function (id) { return document.getElementById(id); }, kini = 0;

  Halaman.pilihan($('daftar'), CV.keahlian.map(function (k) { return { kode: k.nama, nama: k.nama }; }), function (kode) {
    kini = CV.keahlian.findIndex(function (x) { return x.nama === kode; });
    var k = CV.keahlian[kini];
    $('butir').textContent = '';
    k.isi.forEach(function (t) { $('butir').appendChild(Halaman.el('li', '', t)); });
    $('bukti').textContent = k.bukti + '.';
    Halaman.segarkan($('butir'));
  });

  function pilih(i) { $('daftar').children[i].click(); }

  /* Next turun satu bidang; setelah bidang terakhir baru pindah halaman. */
  function langkah(arah) {
    if (!CV.keahlian[kini + arah]) return false;
    pilih(kini + arah);
    return true;
  }

  Halaman.mulai({
    id: 'keahlian',
    langkah: langkah,
    akhir: function () { pilih(CV.keahlian.length - 1); }
  });
})();
