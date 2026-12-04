/* Panggung: berpindah halaman, lintasan karapan, pintasan papan ketik, dan dialog. */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var bingkai = $('bingkai'), tirai = $('tirai'), pelari = $('pelari'), pos = $('pos'), jeda = $('jeda');
  var daftar = $('daftar'), atur = $('atur'), form = $('formAcara'), centang = $('centang');
  var acara = Acara.muat();
  var kini = null, sibuk = false, saatSiap = null, hentiLari = 0, tunda = null;
  var hemat = matchMedia('(prefers-reduced-motion: reduce)');
  /* Versi yang sedang berjalan, dibaca dari ?v= pada tag skrip ini. */
  var VERSI = document.currentScript ? new URL(document.currentScript.src).searchParams.get('v') : null;

  /* Peramban boleh menyimpan index.html sampai 10 menit. Bila versi.txt di server
     sudah lebih baru, ambil index.html terbaru lalu muat ulang sekali. */
  if (VERSI && /^https?:$/.test(location.protocol)) {
    fetch('versi.txt', { cache: 'no-store' }).then(function (r) { return r.ok ? r.text() : null; }).then(function (baru) {
      baru = (baru || '').trim();
      var kunci = 'cv-muat-ulang-' + baru;
      if (!/^\d+$/.test(baru) || baru === VERSI || sessionStorage.getItem(kunci)) return;
      sessionStorage.setItem(kunci, '1');
      return fetch(location.pathname, { cache: 'reload' }).then(function () { location.reload(); });
    }).catch(function () { /* luring: tetap pakai versi yang ada */ });
  }

  function info(id) { return CV.halaman.find(function (h) { return h.id === id; }); }
  function tunggu(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function kirim(pesan) { pesan.cv = 1; if (bingkai.contentWindow) bingkai.contentWindow.postMessage(pesan, '*'); }

  /* ---------- tirai ---------- */
  for (var i = 0; i < 12; i++) tirai.appendChild(document.createElement('i'));
  var bilah = Array.prototype.slice.call(tirai.children);

  function gerakTirai(tutup) {
    if (hemat.matches) return Promise.resolve();
    tirai.classList.add('aktif');
    var anim = bilah.map(function (b, n) {
      var luar = 'translateY(' + (n % 2 ? 101 : -101) + '%)', dalam = 'translateY(0)';
      return b.animate([{ transform: tutup ? luar : dalam }, { transform: tutup ? dalam : luar }],
        { duration: 360, delay: n * 18, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'both' }).finished;
    });
    /* Pengaman: peramban menahan animasi saat tab tidak terlihat. */
    return Promise.race([Promise.all(anim), tunggu(800)]).then(function () {
      if (!tutup) tirai.classList.remove('aktif');
    });
  }

  /* ---------- lintasan ---------- */
  pelari.innerHTML = Karapan;

  function gambarPos() {
    pos.textContent = '';
    acara.halaman.forEach(function (id) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = info(id).nama;
      b.dataset.id = id;
      b.addEventListener('click', function () { buka(id); });
      pos.appendChild(b);
    });
  }

  function lari(id, balik) {
    var tujuan = null;
    Array.prototype.forEach.call(pos.children, function (b) {
      if (b.dataset.id === id) { b.setAttribute('aria-current', 'page'); tujuan = b; } else b.removeAttribute('aria-current');
    });
    if (!tujuan) return;
    var rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
    var x = (pos.offsetLeft + tujuan.offsetLeft + tujuan.offsetWidth / 2) / rem - .9;
    pelari.classList.toggle('balik', !!balik);
    pelari.classList.add('lari');
    pelari.style.transform = 'translateX(' + x.toFixed(3) + 'rem)';
    clearTimeout(hentiLari);
    hentiLari = setTimeout(function () { pelari.classList.remove('lari', 'balik'); }, 980);
  }

  /* ---------- pindah halaman ---------- */
  function muatHalaman(id) {
    return new Promise(function (selesai) {
      var batas = setTimeout(selesai, 4000);
      saatSiap = function (siap) { if (siap === id) { clearTimeout(batas); saatSiap = null; selesai(); } };
      /* ?v= agar peramban tidak memakai halaman lama dari cache sesudah CV diperbarui. */
      var url = new URL('halaman/' + id + '/index.html', location.href).href.split(/[?#]/)[0] + (VERSI ? '?v=' + VERSI : '');
      /* replace agar tombol Kembali peramban tidak menumpuk riwayat bingkai. */
      bingkai.contentWindow.location.replace(url);
    });
  }

  /* arah diisi bila datang dari tombol maju atau mundur (bukan lompat lewat menu). */
  async function buka(id, awal, arah) {
    if (sibuk || id === kini || acara.halaman.indexOf(id) < 0) return;
    sibuk = true;
    var balik = kini && acara.halaman.indexOf(id) < acara.halaman.indexOf(kini);
    kini = id;
    try { history.replaceState(null, '', '#' + id); } catch (e) { /* diabaikan */ }
    lari(id, balik);
    if (!awal) await gerakTirai(true);
    await muatHalaman(id);
    kirim({ tipe: 'acara', acara: { acara: acara.acara, tempat: acara.tempat, tanggal: acara.tanggal } });
    kirim({ tipe: 'masuk', arah: arah || 1 });
    await tunggu(60);
    if (!awal) await gerakTirai(false);
    bingkai.title = info(id).nama;
    sibuk = false;
    /* Tekanan pointer selama tirai bergerak dijalankan sesudahnya, tidak hilang. */
    if (tunda) { var t = tunda; tunda = null; t(); }
  }

  function pindah(arah) {
    if (sibuk) { tunda = function () { pindah(arah); }; return; }
    var tujuan = acara.halaman[acara.halaman.indexOf(kini) + arah];
    if (tujuan) buka(tujuan, false, arah);
  }

  /* Halaman boleh memakai tekanan lebih dulu (misalnya membuka jawaban),
     baru pindah halaman bila langkahnya sudah habis. */
  function langkah(arah) {
    if (sibuk) { tunda = function () { langkah(arah); }; return; }
    kirim({ tipe: 'langkah', arah: arah });
  }

  /* ---------- pintasan ---------- */
  function layarPenuh() {
    if (document.fullscreenElement) document.exitFullscreen();
    else masukPenuh();
  }

  function masukPenuh() {
    var akar = document.documentElement;
    if (!akar.requestFullscreen) return;
    akar.requestFullscreen({ navigationUI: 'hide' }).then(function () {
      /* HP dan tablet: kunci ke posisi mendatar bila didukung. */
      if (screen.orientation && screen.orientation.lock) return screen.orientation.lock('landscape');
    }).catch(function () { /* ditolak peramban: CV tetap jalan biasa */ });
  }

  document.addEventListener('fullscreenchange', function () {
    $('labelPenuh').textContent = document.fullscreenElement ? 'Keluar' : 'Layar penuh';
  });
  if (!document.fullscreenEnabled) { $('layarPenuh').hidden = true; $('mulaiPenuh').hidden = true; }

  function tombol(key) {
    var k = key.toLowerCase();
    /* F5: tombol "mulai tayang" pada banyak pointer. Dipakai untuk layar penuh, bukan memuat ulang. */
    if (k === 'f' || k === 'f5') layarPenuh();
    else if (k === 'm') bukaDaftar();
    else if (k === 'a') bukaAtur();
    else if (k === 'b' || k === '.') { jeda.hidden = !jeda.hidden; if (!jeda.hidden) jeda.focus(); }
    else if (k === 'home') buka(acara.halaman[0]);
    else if (k === 'end') buka(acara.halaman[acara.halaman.length - 1]);
    else if (/^[1-9]$/.test(k) && acara.halaman[k - 1]) buka(acara.halaman[k - 1]);
    else return false;
    return true;
  }

  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || daftar.open || atur.open) return;
    if (!pembuka.hidden) {
      if (Arah.milikTombol(e)) return;
      if (Arah.dari(e) > 0 || ['f', 'F', 'F5'].indexOf(e.key) >= 0) { e.preventDefault(); mulai(true); }
      return;
    }
    if (!jeda.hidden) { e.preventDefault(); jeda.hidden = true; return; }
    if (Arah.milikTombol(e)) return;
    var arah = Arah.dari(e);
    /* Tombol yang ditahan mengirim tekanan berulang: cukup dihitung sekali. */
    if (arah) { e.preventDefault(); if (!e.repeat) langkah(arah); }
    else if (tombol(e.key)) e.preventDefault();
  });

  window.addEventListener('message', function (e) {
    var d = e.data;
    if (e.source !== bingkai.contentWindow || !d || d.cv !== 1) return;
    if (d.tipe === 'siap' && saatSiap) saatSiap(d.id);
    if (d.tipe === 'pindah') pindah(d.arah);
    if (d.tipe === 'tombol' && typeof d.key === 'string') tombol(d.key);
  });

  $('mundur').addEventListener('click', function () { pindah(-1); });
  $('maju').addEventListener('click', function () { pindah(1); });
  $('layarPenuh').addEventListener('click', layarPenuh);
  $('bukaDaftar').addEventListener('click', bukaDaftar);
  $('bukaAtur').addEventListener('click', bukaAtur);
  jeda.addEventListener('click', function () { jeda.hidden = true; });
  document.querySelectorAll('[data-tutup]').forEach(function (b) {
    b.addEventListener('click', function () { b.closest('dialog').close(); });
  });

  /* ---------- daftar halaman ---------- */
  function bukaDaftar() {
    var petak = $('petak');
    petak.textContent = '';
    acara.halaman.forEach(function (id) {
      var h = info(id), b = document.createElement('button');
      var nama = document.createElement('b'), isi = document.createElement('span');
      b.type = 'button';
      nama.textContent = h.nama;
      isi.textContent = h.isi;
      b.append(nama, isi);
      if (id === kini) b.setAttribute('aria-current', 'page');
      b.addEventListener('click', function () { daftar.close(); buka(id); });
      petak.appendChild(b);
    });
    daftar.showModal();
  }

  /* ---------- atur acara ---------- */
  CV.halaman.forEach(function (h) {
    var l = document.createElement('label'), c = document.createElement('input');
    c.type = 'checkbox';
    c.value = h.id;
    l.append(c, document.createTextNode(h.nama));
    centang.appendChild(l);
  });

  function setCentang(daftarId) {
    centang.querySelectorAll('input').forEach(function (c) { c.checked = daftarId.indexOf(c.value) >= 0; });
  }

  function bacaForm() {
    var pilih = Array.prototype.map.call(centang.querySelectorAll(':checked'), function (c) { return c.value; });
    return { acara: form.acara.value, tempat: form.tempat.value, tanggal: form.tanggal.value, halaman: pilih };
  }

  function bukaAtur() {
    ['acara', 'tempat', 'tanggal'].forEach(function (k) { form[k].value = acara[k]; });
    setCentang(acara.halaman);
    $('pesanAtur').textContent = '';
    atur.showModal();
  }

  $('paket').addEventListener('click', function (e) {
    var p = e.target.dataset.paket;
    if (p) setCentang(CV.paket[p]);
  });

  $('salin').addEventListener('click', function () {
    var url = Acara.tautan(bacaForm());
    var salin = navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject();
    salin.then(function () { $('pesanAtur').textContent = 'Tautan disalin. Membukanya langsung memakai isian ini.'; },
      function () { $('pesanAtur').textContent = url; });
  });

  form.addEventListener('submit', function (e) {
    var d = bacaForm();
    if (!d.halaman.length) {
      e.preventDefault();
      $('pesanAtur').textContent = 'Centang minimal satu halaman.';
      return;
    }
    acara = Acara.simpan(d);
    gambarPos();
    kirim({ tipe: 'acara', acara: { acara: acara.acara, tempat: acara.tempat, tanggal: acara.tanggal } });
    if (acara.halaman.indexOf(kini) < 0) buka(acara.halaman[0]);
    else lari(kini);
  });

  /* ---------- mulai ---------- */
  gambarPos();
  var tujuanAwal = location.hash.slice(1);
  var awal = acara.halaman.indexOf(tujuanAwal) >= 0 ? tujuanAwal : acara.halaman[0];
  var pembuka = $('pembuka');
  var pertama = buka(awal, true);

  if (acara.acara) $('pembukaAcara').textContent = acara.acara;
  /* Pengguna bisa saja sudah layar penuh lewat F11. */
  if (!document.fullscreenEnabled) $('mulaiBiasa').textContent = 'Mulai';

  async function mulai(penuh) {
    if (pembuka.hidden) return;
    pembuka.hidden = true;
    if (penuh) masukPenuh();
    await pertama;
    tirai.classList.remove('tutup');
    await gerakTirai(false);
    tirai.classList.remove('aktif');
  }
  $('mulaiPenuh').addEventListener('click', function () { mulai(true); });
  $('mulaiBiasa').addEventListener('click', function () { mulai(false); });
  (document.fullscreenEnabled ? $('mulaiPenuh') : $('mulaiBiasa')).focus();
})();
