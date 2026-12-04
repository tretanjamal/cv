(function () {
  var $ = function (id) { return document.getElementById(id); }, kini = 0;

  CV.perjalanan.forEach(function (p, i) {
    var b = Halaman.el('button', '', String(p.tahun));
    b.addEventListener('click', function () { tampil(i); });
    $('tahun').appendChild(b);
  });

  function tampil(i) {
    var p = CV.perjalanan[i];
    kini = i;
    $('angka').textContent = p.tahun;
    $('judul').textContent = p.judul;
    $('butir').textContent = '';
    p.isi.forEach(function (t) { $('butir').appendChild(Halaman.el('li', '', t)); });
    Halaman.segarkan($('angka'));
    Array.prototype.forEach.call($('tahun').children, function (b, n) {
      if (n === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    });
  }

  function langkah(arah) {
    if (!CV.perjalanan[kini + arah]) return false;
    tampil(kini + arah);
    return true;
  }

  tampil(0);
  Halaman.mulai({ id: 'perjalanan', langkah: langkah, akhir: function () { tampil(CV.perjalanan.length - 1); } });
})();
