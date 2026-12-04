/* Dipakai oleh setiap halaman di folder halaman/.
   Menghubungkan halaman dengan panggung (index.html) lewat postMessage,
   sehingga tetap berfungsi walau dibuka langsung dari folder (file://). */
window.Halaman = (function () {
  var AKAR = '../../';
  var didalamPanggung = window.parent !== window;
  var opsi = {};

  function kirim(pesan) {
    pesan.cv = 1;
    if (didalamPanggung) window.parent.postMessage(pesan, '*');
  }

  function pindah(arah) {
    if (didalamPanggung) return kirim({ tipe: 'pindah', arah: arah });
    var i = CV.halaman.findIndex(function (h) { return h.id === opsi.id; });
    var tujuan = CV.halaman[i + arah];
    if (tujuan) location.href = '../' + tujuan.id + '/index.html';
  }

  function langkah(arah) {
    if (opsi.langkah && opsi.langkah(arah)) return;
    pindah(arah);
  }

  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var t = e.target;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable) return;
    if (Arah.milikTombol(e)) return;
    var arah = Arah.dari(e);
    if (arah) { e.preventDefault(); if (!e.repeat) langkah(arah); return; }
    if (e.key === 'Escape' && opsi.tutup && opsi.tutup()) return;
    /* F5 dari pointer jangan memuat ulang panggung. */
    if (e.key === 'F5' && didalamPanggung) e.preventDefault();
    kirim({ tipe: 'tombol', key: e.key });
  });

  window.addEventListener('message', function (e) {
    var d = e.data;
    if (!didalamPanggung || e.source !== window.parent || !d || d.cv !== 1) return;
    if (d.tipe === 'langkah') langkah(d.arah);
    if (d.tipe === 'acara' && opsi.acara) opsi.acara(d.acara);
    /* Datang lewat tombol mundur: mulai dari langkah terakhir, seperti slide presentasi. */
    if (d.tipe === 'masuk' && d.arah < 0 && opsi.akhir) opsi.akhir();
  });

  function mulai(o) {
    opsi = o;
    if (!didalamPanggung) {
      var a = document.createElement('a');
      a.className = 'kembali';
      a.href = AKAR + 'index.html#' + o.id;
      a.textContent = 'Buka di panggung';
      document.querySelector('.layar').appendChild(a);
    }
    /* Tunggu huruf siap (paling lama 2,5 detik) agar judul tidak sempat kosong. */
    var lapor = function () { kirim({ tipe: 'siap', id: o.id }); };
    var huruf = document.fonts ? Promise.all([document.fonts.load('1em "Dela Gothic One"'), document.fonts.load('1em "Atkinson Hyperlegible Next"')]) : Promise.resolve();
    Promise.race([huruf, new Promise(function (r) { setTimeout(r, 2500); })]).then(lapor, lapor);
  }

  /* Membuat elemen: el('p', 'kelas', 'teks', [anak]) */
  function el(tag, kelas, teks, anak) {
    var n = document.createElement(tag);
    if (tag === 'button') n.type = 'button';
    if (kelas) n.className = kelas;
    if (teks != null) n.textContent = teks;
    (anak || []).forEach(function (a) { n.appendChild(a); });
    return n;
  }

  /* Memutar ulang animasi pergantian isi. */
  function segarkan(n) {
    n.classList.remove('ganti');
    void n.offsetWidth;
    n.classList.add('ganti');
  }

  /* Kelompok tombol pilihan tunggal. */
  function pilihan(wadah, daftar, saatPilih) {
    function set(kode) {
      Array.prototype.forEach.call(wadah.children, function (b) {
        b.setAttribute('aria-pressed', String(b.dataset.kode === kode));
      });
      saatPilih(kode);
    }
    daftar.forEach(function (d) {
      var b = el('button', '', d.nama);
      b.dataset.kode = d.kode;
      b.addEventListener('click', function () { set(d.kode); });
      wadah.appendChild(b);
    });
    set(daftar[0].kode);
  }

  /* Kode QR sebagai SVG. Butuh assets/vendor/qrcode.js. */
  function qr(teks) {
    var q = qrcode(0, 'M');
    q.addData(teks);
    q.make();
    var n = q.getModuleCount(), d = '';
    for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) if (q.isDark(y, x)) d += 'M' + (x + 4) + ' ' + (y + 4) + 'h1v1h-1z';
    var s = n + 8;
    return '<svg viewBox="0 0 ' + s + ' ' + s + '" role="img" aria-label="Kode QR ' + teks + '" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h' + s + 'v' + s + 'H0z"/><path d="' + d + '"/></svg>';
  }

  return { AKAR: AKAR, mulai: mulai, pindah: pindah, el: el, segarkan: segarkan, pilihan: pilihan, qr: qr };
})();
