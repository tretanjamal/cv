(function () {
  var $ = function (id) { return document.getElementById(id); };

  function tampil(t, tombol) {
    Array.prototype.forEach.call($('rak').children, function (b) { b.removeAttribute('aria-current'); });
    tombol.setAttribute('aria-current', 'true');
    $('judul').textContent = t.judul;
    $('asal').textContent = t.penerbit + ', ' + t.waktu;
    Halaman.segarkan($('rinci'));
  }

  CV.tulisan.forEach(function (t) {
    var b = Halaman.el('button', t.jenis, null, [Halaman.el('span', '', t.pendek)]);
    b.setAttribute('aria-label', t.judul);
    b.addEventListener('click', function () { tampil(t, b); });
    $('rak').appendChild(b);
  });

  function hitung(j) { return CV.tulisan.filter(function (t) { return t.jenis === j; }).length; }
  $('kunci').textContent = hitung('buku') + ' buku, ' + hitung('jurnal') + ' jurnal, ' + hitung('koran') + ' artikel koran dan majalah';

  tampil(CV.tulisan[0], $('rak').firstChild);
  Halaman.mulai({ id: 'tulisan' });
})();
