(function () {
  var $ = function (id) { return document.getElementById(id); }, el = Halaman.el;
  var sumber = { penghargaan: CV.penghargaan, sertifikasi: CV.sertifikasi };

  function sorot(d, tombol) {
    Array.prototype.forEach.call($('baris').children, function (b) { b.removeAttribute('aria-current'); });
    tombol.setAttribute('aria-current', 'true');
    $('tahun').textContent = d.tahun;
    $('nama').textContent = d.nama;
    $('oleh').textContent = d.oleh;
    Halaman.segarkan($('sorot'));
  }

  Halaman.pilihan($('pilih'), [
    { kode: 'penghargaan', nama: CV.penghargaan.length + ' penghargaan' },
    { kode: 'sertifikasi', nama: CV.sertifikasi.length + ' sertifikasi' }
  ], function (kode) {
    $('baris').textContent = '';
    sumber[kode].forEach(function (d) {
      var b = el('button', '', null, [el('b', '', String(d.tahun)), el('span', '', d.nama)]);
      b.addEventListener('click', function () { sorot(d, b); });
      $('baris').appendChild(b);
    });
    sorot(sumber[kode][0], $('baris').firstChild);
  });

  Halaman.mulai({ id: 'penghargaan' });
})();
