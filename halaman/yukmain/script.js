(function () {
  var $ = function (id) { return document.getElementById(id); }, el = Halaman.el, Y = CV.yukmain;
  var sudahQr = false, jagaSampai = 0;
  var jenis = { gim: 'Game edukasi', mpi: 'Media interaktif', lab: 'Lab maya' };

  Y.angka.forEach(function (a) {
    $('angka').appendChild(el('div', '', null, [el('b', '', String(a.n)), el('span', '', a.l)]));
  });
  $('angka').title = 'Data per ' + Y.per;
  $('qr').innerHTML = Halaman.qr(Y.url);

  function buka(url) {
    $('situs').src = url;
    $('tabBaru').href = url;
    $('alamat').textContent = url.replace(/^https:\/\/|\/$/g, '');
    $('demo').hidden = false;
    jagaSampai = Date.now() + 8000;
    $('demo').focus();
  }

  function tampilQr() {
    $('qrBesar').hidden = false;
    $('qrBesar').focus();
  }

  function tutup() {
    if (!$('qrBesar').hidden) { $('qrBesar').hidden = true; sudahQr = true; $('besarQr').focus(); return true; }
    if ($('demo').hidden) return false;
    $('demo').hidden = true;
    $('petunjuk').hidden = true;
    $('situs').src = 'about:blank';
    $('buka').focus();
    return true;
  }

  Halaman.pilihan($('pilih'), [{ kode: '', nama: 'Semua' }].concat(Object.keys(jenis).map(function (k) {
    return { kode: k, nama: jenis[k] };
  })), function (kode) {
    $('game').textContent = '';
    Y.game.forEach(function (g) {
      if (kode && g.jenis !== kode) return;
      var b = el('button', g.jenis, null, [el('b', '', g.nama), el('span', '', g.mapel + ', ', [el('i', '', g.kelas)])]);
      b.addEventListener('click', function () { buka(Y.url + g.slug + '/'); });
      $('game').appendChild(b);
    });
  });

  /* Selama situs di dalam demo yang dipilih, tombol pointer masuk ke situs itu
     dan tidak sampai ke CV. Beri tahu penyaji cara mengembalikannya. */
  window.addEventListener('blur', function () {
    setTimeout(function () {
      var diSitus = !$('demo').hidden && document.activeElement === $('situs');
      /* Situs Yuk Main merebut fokus saat selesai dimuat. Ambil kembali,
         agar tombol Next berikutnya tetap sampai ke CV. */
      if (diSitus && Date.now() < jagaSampai) { $('demo').focus(); return; }
      $('petunjuk').hidden = !diSitus;
    });
  });
  $('situs').addEventListener('load', function () {
    if (!$('demo').hidden) jagaSampai = Date.now() + 2500;
  });
  window.addEventListener('focus', function () { $('petunjuk').hidden = true; });

  $('buka').addEventListener('click', function () { buka(Y.url); });
  $('tutupDemo').addEventListener('click', tutup);
  $('besarQr').addEventListener('click', tampilQr);
  $('qrBesar').addEventListener('click', tutup);

  /* Urutan Next: tampilkan QR, tutup QR, buka Yuk Main, lalu pindah halaman.
     Previous menempuh urutan yang sama dari belakang. */
  function langkah(arah) {
    var qrTerbuka = !$('qrBesar').hidden, demoTerbuka = !$('demo').hidden;
    if (arah > 0) {
      if (demoTerbuka) return false;
      if (qrTerbuka) return tutup();
      if (sudahQr) buka(Y.url); else tampilQr();
      return true;
    }
    if (demoTerbuka) return tutup();
    if (qrTerbuka) { tutup(); sudahQr = false; return true; }
    if (sudahQr) { tampilQr(); return true; }
    return false;
  }

  Halaman.mulai({
    id: 'yukmain',
    tutup: tutup,
    langkah: langkah,
    /* Datang dari halaman sesudahnya: QR sudah lewat, Yuk Main belum dibuka. */
    akhir: function () { sudahQr = true; }
  });
})();
