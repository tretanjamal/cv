(function () {
  var $ = function (id) { return document.getElementById(id); }, el = Halaman.el, asal = null;

  CV.kontak.sosial.forEach(function (s) {
    var isi = s.url ? el('a', '', s.teks) : el('span', '', s.teks);
    if (s.url) { isi.href = s.url; isi.target = '_blank'; isi.rel = 'noopener'; }
    $('sosial').appendChild(el('li', '', null, [el('b', '', s.nama), isi]));
  });

  CV.kontak.qr.forEach(function (q) {
    var gambar = el('div'), b = el('button', '', null, [gambar, el('div', '', null, [el('b', '', q.nama), el('span', '', q.isi), el('span', '', q.teks)])]);
    gambar.innerHTML = Halaman.qr(q.url);
    b.addEventListener('click', function () {
      asal = b;
      $('gambar').innerHTML = Halaman.qr(q.url);
      $('alamat').textContent = q.teks;
      $('besar').hidden = false;
      $('besar').focus();
    });
    $('qr').appendChild(b);
  });

  function tutup() {
    if ($('besar').hidden) return false;
    $('besar').hidden = true;
    if (asal) asal.focus();
    return true;
  }
  $('besar').addEventListener('click', tutup);

  Halaman.mulai({
    id: 'penutup',
    tutup: tutup,
    langkah: tutup,
    acara: function (a) {
      var t = [a.acara, a.tempat, a.tanggal].filter(Boolean).join(', ');
      $('acara').textContent = t;
      $('acara').hidden = !t;
    }
  });
})();
