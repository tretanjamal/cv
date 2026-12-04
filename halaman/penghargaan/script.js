(function () {
  var $ = function (id) { return document.getElementById(id); }, el = Halaman.el;
  var sumber = { penghargaan: CV.penghargaan, sertifikasi: CV.sertifikasi };
  var jenis = 'penghargaan', kini = 0;

  function sorot(i) {
    var d = sumber[jenis][i];
    kini = i;
    Array.prototype.forEach.call($('baris').children, function (b, n) {
      if (n === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    });
    $('tahun').textContent = d.tahun;
    $('nama').textContent = d.nama;
    $('oleh').textContent = d.oleh;
    Halaman.segarkan($('sorot'));
  }

  Halaman.pilihan($('pilih'), [
    { kode: 'penghargaan', nama: CV.penghargaan.length + ' penghargaan' },
    { kode: 'sertifikasi', nama: CV.sertifikasi.length + ' sertifikasi' }
  ], function (kode) {
    jenis = kode;
    $('baris').textContent = '';
    sumber[kode].forEach(function (d, i) {
      var b = el('button', '', null, [el('b', '', String(d.tahun)), el('span', '', d.nama)]);
      b.addEventListener('click', function () { sorot(i); });
      $('baris').appendChild(b);
    });
    sorot(0);
  });

  /* Ganti tab, lalu sorot baris ke-i (bawaan: baris pertama). */
  function tab(kode, i) {
    $('pilih').children[kode === 'penghargaan' ? 0 : 1].click();
    if (i) sorot(i);
  }

  /* Next: turun satu per satu di penghargaan, lalu sertifikasi, baru pindah halaman. */
  function langkah(arah) {
    if (sumber[jenis][kini + arah]) { sorot(kini + arah); return true; }
    if (arah > 0 && jenis === 'penghargaan') { tab('sertifikasi'); return true; }
    if (arah < 0 && jenis === 'sertifikasi') { tab('penghargaan', CV.penghargaan.length - 1); return true; }
    return false;
  }

  Halaman.mulai({
    id: 'penghargaan',
    langkah: langkah,
    akhir: function () { tab('sertifikasi', CV.sertifikasi.length - 1); }
  });
})();
