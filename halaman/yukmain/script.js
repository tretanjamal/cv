(function () {
  var $ = function (id) { return document.getElementById(id); }, el = Halaman.el, Y = CV.yukmain;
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
    $('tutupDemo').focus();
  }

  function tutup() {
    if (!$('qrBesar').hidden) { $('qrBesar').hidden = true; $('besarQr').focus(); return true; }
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
    setTimeout(function () { $('petunjuk').hidden = $('demo').hidden || document.activeElement !== $('situs'); });
  });
  window.addEventListener('focus', function () { $('petunjuk').hidden = true; });

  $('buka').addEventListener('click', function () { buka(Y.url); });
  $('tutupDemo').addEventListener('click', tutup);
  $('besarQr').addEventListener('click', function () { $('qrBesar').hidden = false; $('qrBesar').focus(); });
  $('qrBesar').addEventListener('click', tutup);

  Halaman.mulai({
    id: 'yukmain',
    tutup: tutup,
    /* Tombol maju atau mundur menutup demo lebih dulu. */
    langkah: tutup
  });
})();
