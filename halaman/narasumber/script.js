(function () {
  var $ = function (id) { return document.getElementById(id); }, el = Halaman.el;
  var semua = CV.narasumber, petak = [], aktif = '';

  $('judul').textContent = semua.length + ' sesi berbagi';
  CV.dampak.forEach(function (d) {
    $('dampak').appendChild(el('div', '', null, [el('b', '', d.n), el('span', '', d.l)]));
  });

  function kapan(s) { return (s.tanggal ? s.tanggal + ' ' : '') + s.tahun; }

  function rinci(s, tombol) {
    petak.forEach(function (p) { p.tombol.removeAttribute('aria-current'); });
    if (tombol) tombol.setAttribute('aria-current', 'true');
    $('rinci').textContent = '';
    $('rinci').append(el('b', '', s.nama), el('span', '', s.oleh + ', ' + kapan(s)));
  }

  var perTahun = {};
  semua.forEach(function (s) { (perTahun[s.tahun] = perTahun[s.tahun] || []).push(s); });
  Object.keys(perTahun).sort().forEach(function (t) {
    var kotak = el('div', 'kotak'), label = el('span'), jumlah = el('span');
    label.append(el('b', '', t), jumlah);
    /* Data ditulis dari yang terbaru, grafik berjalan dari yang terlama. */
    perTahun[t].slice().reverse().forEach(function (s) {
      var b = el('button');
      b.setAttribute('aria-label', s.nama + ', ' + kapan(s));
      b.addEventListener('mouseenter', function () { rinci(s, b); });
      b.addEventListener('focus', function () { rinci(s, b); });
      b.addEventListener('click', function () { rinci(s, b); });
      kotak.appendChild(b);
      petak.push({ data: s, tombol: b, tahun: t, label: jumlah });
    });
    $('grafik').appendChild(el('div', 'tahun', null, [label, kotak]));
  });

  function cocok(s) { return !aktif || s.kelompok === aktif; }

  function saring(kode) {
    aktif = kode;
    var hitung = {};
    petak.forEach(function (p) {
      var ya = cocok(p.data);
      p.tombol.classList.toggle('redup', !ya);
      hitung[p.tahun] = (hitung[p.tahun] || 0) + (ya ? 1 : 0);
      p.label.textContent = ': ' + hitung[p.tahun] + ' sesi';
    });
    var terbaru = semua.find(cocok), milik = petak.find(function (p) { return p.data === terbaru; });
    rinci(terbaru, milik.tombol);
  }

  var pilihan = [{ kode: '', nama: 'Semua' }].concat(Object.keys(CV.kelompok).map(function (k) {
    var n = semua.filter(function (s) { return s.kelompok === k; }).length;
    return { kode: k, nama: CV.kelompok[k] + ' (' + n + ')' };
  }));
  Halaman.pilihan($('pilih'), pilihan, saring);

  function tutup() {
    if ($('tabel').hidden) return false;
    $('tabel').hidden = true;
    $('bukaTabel').focus();
    return true;
  }

  $('bukaTabel').addEventListener('click', function () {
    $('baris').textContent = '';
    semua.filter(cocok).forEach(function (s) {
      $('baris').appendChild(el('li', '', null, [el('b', '', kapan(s)), el('span', '', s.oleh), el('span', '', s.nama)]));
    });
    $('tabel').hidden = false;
    $('tutupTabel').focus();
  });
  $('tutupTabel').addEventListener('click', tutup);

  Halaman.mulai({ id: 'narasumber', tutup: tutup });
})();
