(function () {
  var $ = function (id) { return document.getElementById(id); };
  var ronde = 0, terbuka = false, sudah = {};

  CV.tebak.forEach(function (_, i) {
    var b = Halaman.el('button', '', String(i + 1));
    b.setAttribute('aria-label', 'Pernyataan ' + (i + 1));
    b.addEventListener('click', function () { tampil(i); });
    $('bulat').appendChild(b);
  });

  function tampil(i) {
    ronde = i;
    terbuka = false;
    $('teks').textContent = CV.tebak[i].teks;
    Halaman.segarkan($('teks'));
    $('jawab').hidden = false;
    $('buka').hidden = true;
    Array.prototype.forEach.call($('bulat').children, function (b, n) {
      b.classList.toggle('sudah', !!sudah[n]);
      if (n === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    });
  }

  function buka() {
    var t = CV.tebak[ronde];
    terbuka = sudah[ronde] = true;
    $('cap').textContent = t.benar ? 'Fakta' : 'Tipuan';
    $('cap').classList.toggle('salah', !t.benar);
    $('inti').textContent = t.jawab;
    $('cerita').textContent = t.cerita;
    $('lanjut').textContent = ronde < CV.tebak.length - 1 ? 'Berikutnya' : 'Lanjut';
    $('jawab').hidden = true;
    $('buka').hidden = false;
    Halaman.segarkan($('cap'));
  }

  function langkah(arah) {
    if (arah > 0) {
      if (!terbuka) { buka(); return true; }
      if (ronde < CV.tebak.length - 1) { tampil(ronde + 1); return true; }
      return false;
    }
    if (terbuka) { tampil(ronde); return true; }
    if (ronde > 0) { tampil(ronde - 1); return true; }
    return false;
  }

  $('jawab').addEventListener('click', function (e) { if (e.target.dataset.jawab) buka(); });
  $('lanjut').addEventListener('click', function () { if (!langkah(1)) Halaman.pindah(1); });

  tampil(0);
  Halaman.mulai({ id: 'tebak', langkah: langkah, akhir: function () { tampil(CV.tebak.length - 1); buka(); } });
})();
